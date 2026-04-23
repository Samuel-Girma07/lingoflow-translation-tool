import { NextRequest, NextResponse } from "next/server";

const MAX_TEXT_LENGTH = 10000;
const AZURE_TIMEOUT_MS = 10000; // 10s timeout for Azure API calls
const LLM_TIMEOUT_MS = 30000; // 30s timeout for LLM API calls
const LOW_CONFIDENCE_THRESHOLD = 0.3;

// TODO: Implement rate limiting for production (e.g., per-IP sliding window).
// Consider using `next-rate-limit`, a Redis-backed counter, or middleware.
// Without rate limiting, the endpoint is vulnerable to abuse and quota exhaustion.

interface DetectRequestBody {
  text: string;
}

interface DetectResult {
  language: string;
  score: number;
  warning?: string;
}

/**
 * Maps Azure API HTTP status codes to actionable error messages.
 */
function getAzureErrorMessage(status: number, body?: string): string {
  switch (status) {
    case 401:
      return "Azure Translator authentication failed. Please check your AZURE_TRANSLATOR_KEY.";
    case 403:
      return "Azure Translator access denied. Your subscription may be disabled or the resource is not authorized.";
    case 429:
      return "Azure Translator rate limit exceeded. Please wait a moment and try again.";
    case 503:
      return "Azure Translator service is temporarily unavailable. Please try again later.";
    default:
      return `Azure Detect API error (${status})${body ? `: ${body.slice(0, 200)}` : ""}`;
  }
}

/**
 * Maps Azure error status codes to a short code string for programmatic handling.
 */
function getAzureErrorCode(status: number): string {
  switch (status) {
    case 401:
      return "AUTH_INVALID_KEY";
    case 403:
      return "ACCESS_DENIED";
    case 429:
      return "RATE_LIMITED";
    case 503:
      return "SERVICE_UNAVAILABLE";
    default:
      return "AZURE_ERROR";
  }
}

async function detectWithAzure(
  text: string
): Promise<DetectResult> {
  const key = process.env.AZURE_TRANSLATOR_KEY;
  const region = process.env.AZURE_TRANSLATOR_REGION || "global";
  const endpoint =
    process.env.AZURE_TRANSLATOR_ENDPOINT ||
    "https://api.cognitive.microsofttranslator.com";

  if (!key) {
    throw new Error("AZURE_TRANSLATOR_KEY is not configured");
  }

  const url = `${endpoint}/detect?api-version=3.0`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), AZURE_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Ocp-Apim-Subscription-Region": region,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([{ text }]),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      const error = new Error(getAzureErrorMessage(response.status, errorBody));
      (error as Error & { code?: string }).code = getAzureErrorCode(response.status);
      throw error;
    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Unexpected response from Azure Detect API");
    }

    return {
      language: data[0].language,
      score: data[0].score,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      const error = new Error("Azure Detect API request timed out. Please try again.");
      (error as Error & { code?: string }).code = "TIMEOUT";
      throw error;
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

async function detectWithLLM(
  text: string
): Promise<DetectResult> {
  const ZAI = (await import("z-ai-web-dev-sdk")).default;
  const zai = await ZAI.create();

  const isShortText = text.trim().length < 3;

  const prompt = `You are a language detection expert. Analyze the text below and identify its language.

${isShortText ? "Note: The text is very short (< 3 characters), which makes detection harder. Make your best guess based on character patterns, script, or Unicode ranges." : ""}

If the text contains multiple languages, identify the dominant language and set "isMixed" to true.

Respond with ONLY a valid JSON object (no markdown, no extra text) with these fields:
- "language": ISO 639-1 language code (e.g., "en", "fr", "es", "de", "ja", "zh-Hans", "zh-Hant", "ar", "hi", "ko", "ru", "pt", "it", "nl", "sv", "tr", "pl", "uk", "vi", "th"). For Chinese, use "zh-Hans" for Simplified and "zh-Hant" for Traditional.
- "score": Confidence level between 0 and 1. Use lower values (0.1-0.4) for short or ambiguous text.
- "isMixed": true if the text contains significant content in multiple languages, false otherwise.

Text to analyze: "${text.slice(0, 1000)}"`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), LLM_TIMEOUT_MS);

  try {
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a language detection expert. You must respond with valid JSON only. No markdown, no code fences, no explanation—just the raw JSON object.",
        },
        { role: "user", content: prompt },
      ],
      thinking: { type: "disabled" },
    });

    const content = completion.choices[0]?.message?.content?.trim();
    if (!content) throw new Error("LLM returned empty detection result");

    // Strip markdown code fences if the LLM wrapped its output
    const cleaned = content
      .replace(/^```(?:json)?\s*\n?/i, "")
      .replace(/\n?```\s*$/i, "")
      .trim();

    try {
      const parsed = JSON.parse(cleaned);
      const language =
        typeof parsed.language === "string" && parsed.language.trim()
          ? parsed.language.trim()
          : "en";
      const score =
        typeof parsed.score === "number" &&
        parsed.score >= 0 &&
        parsed.score <= 1
          ? parsed.score
          : 0.5;

      return { language, score };
    } catch {
      return { language: "en", score: 0.5 };
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      const error = new Error("LLM detection request timed out. Please try again.");
      (error as Error & { code?: string }).code = "TIMEOUT";
      throw error;
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Adds security headers to the response.
 */
function withSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    let body: DetectRequestBody;
    try {
      body = await request.json();
    } catch {
      return withSecurityHeaders(
        NextResponse.json(
          { error: "Invalid JSON in request body", code: "INVALID_BODY" },
          { status: 400 }
        )
      );
    }

    const { text } = body;

    // Validate that text is a string
    if (typeof text !== "string") {
      return withSecurityHeaders(
        NextResponse.json(
          {
            error: "Text must be a string",
            code: "INVALID_TYPE",
          },
          { status: 400 }
        )
      );
    }

    // Validate that text is not empty
    if (text.trim().length === 0) {
      return withSecurityHeaders(
        NextResponse.json(
          { error: "Text is required for language detection", code: "EMPTY_TEXT" },
          { status: 400 }
        )
      );
    }

    // Validate max text length
    if (text.length > MAX_TEXT_LENGTH) {
      return withSecurityHeaders(
        NextResponse.json(
          {
            error: `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters`,
            code: "TEXT_TOO_LONG",
          },
          { status: 400 }
        )
      );
    }

    // Handle very short text upfront — return low-confidence warning
    const isShortText = text.trim().length < 3;

    let result: DetectResult;

    if (process.env.AZURE_TRANSLATOR_KEY) {
      try {
        result = await detectWithAzure(text);
      } catch (azureError) {
        console.warn(
          "Azure Detect failed, falling back to LLM:",
          azureError instanceof Error ? azureError.message : azureError
        );
        result = await detectWithLLM(text);
      }
    } else {
      result = await detectWithLLM(text);
    }

    // Add confidence warning if score is very low
    if (result.score < LOW_CONFIDENCE_THRESHOLD) {
      result.warning =
        "Low confidence detection result. The text may be too short, ambiguous, or contain mixed languages.";
    } else if (isShortText && result.score >= LOW_CONFIDENCE_THRESHOLD) {
      // Even with a decent score, very short text is inherently unreliable
      result.warning =
        "Detection based on very short text (< 3 characters). Result may be unreliable.";
    }

    return withSecurityHeaders(NextResponse.json(result));
  } catch (error) {
    console.error("Detection error:", error);
    const message =
      error instanceof Error ? error.message : "Detection failed";
    const code =
      error instanceof Error &&
      "code" in error &&
      typeof (error as Error & { code?: string }).code === "string"
        ? (error as Error & { code?: string }).code
        : undefined;

    return withSecurityHeaders(
      NextResponse.json(
        { error: `Detection failed: ${message}`, ...(code ? { code } : {}) },
        { status: 500 }
      )
    );
  }
}

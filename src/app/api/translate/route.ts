import { NextRequest, NextResponse } from "next/server";
import { languages } from "@/lib/languages";

const MAX_TEXT_LENGTH = 5000;
const MAX_REQUEST_SIZE = 1024 * 100; // 100 KB request body size limit
const AZURE_TIMEOUT_MS = 10_000; // 10 seconds for Azure API call
const LLM_TIMEOUT_MS = 30_000; // 30 seconds for LLM call

// Build a Set of supported language codes for O(1) lookup
const SUPPORTED_LANG_CODES = new Set(languages.map((l) => l.code));

/**
 * Rate Limiting (Production Note):
 * -------------------------------
 * This route does not implement server-side rate limiting. In production, consider:
 *
 * 1. **Upstream rate limiting** via a reverse proxy (e.g., Cloudflare, Nginx limit_req)
 *    or API gateway (e.g., AWS API Gateway throttling, Kong rate-limiting plugin).
 *
 * 2. **Application-level rate limiting** using a library like `rate-limiter-flexible`
 *    backed by Redis or an in-memory store. Example:
 *
 *    const rateLimiter = new RateLimiterMemory({
 *      points: 20,            // 20 requests
 *      duration: 60,          // per 60 seconds
 *    });
 *
 *    // In the handler, before processing:
 *    try {
 *      await rateLimiter.consume(ip);
 *    } catch {
 *      return NextResponse.json(
 *        { error: "Too many requests. Please try again later.", code: "RATE_LIMITED" },
 *        { status: 429 }
 *      );
 *    }
 *
 * 3. **Per-user limits** based on authentication (e.g., NextAuth session) to prevent abuse
 *    while allowing legitimate users normal access.
 */

// ─── Consistent error response helper ────────────────────────────────────────

interface ErrorResponse {
  error: string;
  code?: string;
  details?: string;
}

function errorResponse(
  error: string,
  status: number,
  code?: string,
  details?: string
) {
  const body: ErrorResponse = { error };
  if (code) body.code = code;
  if (details) body.details = details;
  return NextResponse.json(body, { status });
}

// ─── Security headers ────────────────────────────────────────────────────────

function withSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, proxy-revalidate"
  );
  return response;
}

// ─── Request body interface ──────────────────────────────────────────────────

interface TranslateRequestBody {
  text: string;
  sourceLang: string;
  targetLang: string;
}

// ─── Azure error mapper ──────────────────────────────────────────────────────

function mapAzureError(status: number, body: string): ErrorResponse {
  switch (status) {
    case 401:
      return {
        error:
          "Azure Translator authentication failed. The API key is invalid or missing.",
        code: "AZURE_AUTH_INVALID",
        details:
          "Check your AZURE_TRANSLATOR_KEY environment variable. Ensure it matches the key from the Azure portal.",
      };
    case 403:
      return {
        error:
          "Access denied by Azure Translator. Your subscription may be suspended or the resource region is incorrect.",
        code: "AZURE_ACCESS_DENIED",
        details:
          "Verify your Azure subscription is active and AZURE_TRANSLATOR_REGION matches your resource region.",
      };
    case 429:
      return {
        error:
          "Azure Translator rate limit exceeded. Too many requests in a short period.",
        code: "AZURE_RATE_LIMITED",
        details:
          "Wait a moment and try again. Consider upgrading your Azure Translator pricing tier for higher throughput.",
      };
    case 404:
      return {
        error:
          "Azure Translator resource not found. The endpoint URL may be incorrect.",
        code: "AZURE_NOT_FOUND",
        details: `Verify AZURE_TRANSLATOR_ENDPOINT is correct. Raw response: ${body.slice(0, 200)}`,
      };
    case 503:
      return {
        error:
          "Azure Translator service is temporarily unavailable.",
        code: "AZURE_SERVICE_UNAVAILABLE",
        details:
          "The service may be experiencing an outage. Try again in a few moments.",
      };
    default:
      return {
        error: `Azure Translator API error (HTTP ${status}).`,
        code: "AZURE_ERROR",
        details: body.slice(0, 300),
      };
  }
}

// ─── Azure Translator ────────────────────────────────────────────────────────

async function translateWithAzure(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<{ translatedText: string; detectedLanguage?: string }> {
  const key = process.env.AZURE_TRANSLATOR_KEY;
  const region = process.env.AZURE_TRANSLATOR_REGION || "global";
  const endpoint =
    process.env.AZURE_TRANSLATOR_ENDPOINT ||
    "https://api.cognitive.microsofttranslator.com";

  if (!key) {
    throw Object.assign(
      new Error("AZURE_TRANSLATOR_KEY is not configured"),
      { code: "AZURE_NOT_CONFIGURED" }
    );
  }

  const url = `${endpoint}/translate?api-version=3.0&to=${targetLang}${
    sourceLang !== "auto" ? `&from=${sourceLang}` : ""
  }`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), AZURE_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Ocp-Apim-Subscription-Region": region,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([{ text }]),
      signal: controller.signal,
    });
  } catch (err) {
    if (controller.signal.aborted) {
      throw Object.assign(
        new Error(
          `Azure Translator request timed out after ${AZURE_TIMEOUT_MS / 1000} seconds.`
        ),
        { code: "AZURE_TIMEOUT" }
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const errorBody = await response.text();
    const mapped = mapAzureError(response.status, errorBody);
    throw Object.assign(new Error(mapped.error), {
      code: mapped.code,
      details: mapped.details,
    });
  }

  const data = await response.json();

  if (
    !Array.isArray(data) ||
    data.length === 0 ||
    !data[0].translations?.[0]
  ) {
    throw Object.assign(
      new Error("Unexpected response format from Azure Translator."),
      { code: "AZURE_BAD_RESPONSE" }
    );
  }

  const translatedText = data[0].translations[0].text;
  const detectedLanguage = data[0].detectedLanguage?.language;

  return { translatedText, detectedLanguage };
}

// ─── LLM Translator ──────────────────────────────────────────────────────────

async function translateWithLLM(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<{ translatedText: string; detectedLanguage?: string }> {
  const ZAI = (await import("z-ai-web-dev-sdk")).default;
  const zai = await ZAI.create();

  const isAutoDetect = sourceLang === "auto";
  const sourceLangName = isAutoDetect
    ? "the language of the source text (auto-detect)"
    : sourceLang;

  const isShortText = text.trim().length <= 5;
  const isLongText = text.length > 2000;
  const hasCodeSnippet =
    /```[\s\S]*?```/.test(text) ||
    /^(import |export |function |const |let |var |class |def |return )/m.test(
      text
    );

  // Build context-aware prompt sections
  const edgeCaseInstructions: string[] = [];

  if (isAutoDetect) {
    edgeCaseInstructions.push(
      "First, identify the language of the source text. " +
        "After your translation, on a new line at the very end, output exactly: " +
        "DETECTED_LANG:<code> where <code> is the ISO 639-1 language code " +
        "(use zh-Hans for Simplified Chinese, zh-Hant for Traditional Chinese). " +
        "For example: DETECTED_LANG:fr"
    );
  }

  if (isShortText) {
    edgeCaseInstructions.push(
      "The source text is very short. Be especially careful with single words or short phrases — " +
        "choose the most common, natural translation. Do not over-interpret brief input."
    );
  }

  if (isLongText) {
    edgeCaseInstructions.push(
      "The source text is long. Maintain consistency in terminology and style throughout. " +
        "Translate the full text — do not truncate or summarize."
    );
  }

  if (hasCodeSnippet) {
    edgeCaseInstructions.push(
      "The source text contains code or code-like fragments. " +
        "Do NOT translate code keywords, variable names, function names, or syntax — " +
        "only translate comments, strings, and natural language within the code."
    );
  }

  edgeCaseInstructions.push(
    "Preserve any special characters, HTML/XML tags, placeholders like {name} or %s, " +
      "emoji, and formatting (line breaks, markdown). Do not alter them."
  );

  const edgeCaseBlock =
    edgeCaseInstructions.length > 0
      ? `\nSpecial instructions:\n${edgeCaseInstructions.map((s) => `- ${s}`).join("\n")}`
      : "";

  const prompt = `You are a professional translator. Translate the following text from ${sourceLangName} to ${targetLang}.

Rules:
- Provide ONLY the translated text${isAutoDetect ? " followed by the DETECTED_LANG line" : ""}, nothing else
- Do not add explanations, notes, or commentary
- Preserve the original formatting, tone, and style
- If the source and target languages are the same, return the original text unchanged
- If you cannot detect the language or translate, respond with the original text unchanged${edgeCaseBlock}

Text to translate:
${text}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), LLM_TIMEOUT_MS);

  let completion: Awaited<ReturnType<typeof zai.chat.completions.create>>;
  try {
    completion = await zai.chat.completions.create(
      {
        messages: [
          {
            role: "assistant",
            content:
              "You are a professional translator that provides accurate, natural translations.",
          },
          { role: "user", content: prompt },
        ],
        thinking: { type: "disabled" },
      }
      // Note: z-ai-web-dev-sdk may not support AbortSignal directly in the
      // options, but we clear the timeout below to prevent hangs.
    );
  } catch (err) {
    if (controller.signal.aborted) {
      throw Object.assign(
        new Error(
          `LLM translation request timed out after ${LLM_TIMEOUT_MS / 1000} seconds.`
        ),
        { code: "LLM_TIMEOUT" }
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }

  // Abort if we still timed out during the call
  if (controller.signal.aborted) {
    throw Object.assign(
      new Error(
        `LLM translation request timed out after ${LLM_TIMEOUT_MS / 1000} seconds.`
      ),
      { code: "LLM_TIMEOUT" }
    );
  }

  let rawContent = completion.choices[0]?.message?.content?.trim();

  if (!rawContent) {
    throw Object.assign(new Error("LLM returned empty translation."), {
      code: "LLM_EMPTY_RESPONSE",
    });
  }

  // Extract detected language if auto-detect was requested
  let detectedLanguage: string | undefined;
  if (isAutoDetect) {
    const detectedMatch = rawContent.match(
      /DETECTED_LANG:([a-zA-Z]{2,4}(?:-[A-Za-z]+)?)/
    );
    if (detectedMatch) {
      detectedLanguage = detectedMatch[1];
      // Remove the detection marker from the translated text
      rawContent = rawContent.replace(
        /DETECTED_LANG:[a-zA-Z]{2,4}(?:-[A-Za-z]+)?/,
        ""
      ).trim();
    }
  }

  return { translatedText: rawContent, detectedLanguage };
}

// ─── Main POST handler ───────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // ── 9. Request size limit check ────────────────────────────────────────
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_REQUEST_SIZE) {
      return withSecurityHeaders(
        errorResponse(
          `Request body too large. Maximum size is ${MAX_REQUEST_SIZE / 1024} KB.`,
          413,
          "REQUEST_TOO_LARGE"
        )
      );
    }

    // Parse body with a size guard for cases where Content-Length is absent
    let bodyText: string;
    try {
      bodyText = await request.text();
    } catch {
      return withSecurityHeaders(
        errorResponse(
          "Failed to read request body.",
          400,
          "BODY_READ_ERROR"
        )
      );
    }

    if (bodyText.length > MAX_REQUEST_SIZE) {
      return withSecurityHeaders(
        errorResponse(
          `Request body too large. Maximum size is ${MAX_REQUEST_SIZE / 1024} KB.`,
          413,
          "REQUEST_TOO_LARGE"
        )
      );
    }

    let body: TranslateRequestBody;
    try {
      body = JSON.parse(bodyText);
    } catch {
      return withSecurityHeaders(
        errorResponse(
          "Invalid JSON in request body.",
          400,
          "INVALID_JSON"
        )
      );
    }

    let { text, sourceLang, targetLang } = body;

    // ── Validation ─────────────────────────────────────────────────────────
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return withSecurityHeaders(
        errorResponse(
          "Text is required and cannot be empty.",
          400,
          "EMPTY_TEXT"
        )
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return withSecurityHeaders(
        errorResponse(
          `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters.`,
          400,
          "TEXT_TOO_LONG",
          `Your text is ${text.length} characters. Shorten it to ${MAX_TEXT_LENGTH} or fewer.`
        )
      );
    }

    if (!targetLang || typeof targetLang !== "string") {
      return withSecurityHeaders(
        errorResponse(
          "Target language is required.",
          400,
          "MISSING_TARGET_LANG"
        )
      );
    }

    if (!sourceLang || typeof sourceLang !== "string") {
      return withSecurityHeaders(
        errorResponse(
          "Source language is required.",
          400,
          "MISSING_SOURCE_LANG"
        )
      );
    }

    // ── 3. Input sanitization: trim & validate language codes ──────────────
    sourceLang = sourceLang.trim().toLowerCase();
    targetLang = targetLang.trim().toLowerCase();

    // Allow "auto" for sourceLang but not for targetLang
    if (!SUPPORTED_LANG_CODES.has(sourceLang) && sourceLang !== "auto") {
      return withSecurityHeaders(
        errorResponse(
          `Unsupported source language: "${sourceLang}".`,
          400,
          "INVALID_SOURCE_LANG",
          `Supported codes: ${[...SUPPORTED_LANG_CODES].sort().join(", ")}`
        )
      );
    }

    if (!SUPPORTED_LANG_CODES.has(targetLang) || targetLang === "auto") {
      return withSecurityHeaders(
        errorResponse(
          `Unsupported target language: "${targetLang}". "auto" is not a valid target language.`,
          400,
          "INVALID_TARGET_LANG",
          `Supported codes: ${[...SUPPORTED_LANG_CODES]
            .filter((c) => c !== "auto")
            .sort()
            .join(", ")}`
        )
      );
    }

    // ── 4. Same-language short-circuit with specific message ───────────────
    if (sourceLang !== "auto" && sourceLang === targetLang) {
      return withSecurityHeaders(
        NextResponse.json({
          translatedText: text,
          detectedLanguage: null,
          source: "none",
          message:
            "Source and target languages are identical; translation was skipped.",
        })
      );
    }

    // ── Translation with dual-engine architecture ──────────────────────────
    let result: { translatedText: string; detectedLanguage?: string };
    let source: string;

    // Try Azure Translator first if configured
    if (process.env.AZURE_TRANSLATOR_KEY) {
      try {
        result = await translateWithAzure(text, sourceLang, targetLang);
        source = "azure";
      } catch (azureError) {
        const code =
          azureError instanceof Error &&
          "code" in azureError &&
          typeof (azureError as Error & { code?: string }).code === "string"
            ? (azureError as Error & { code: string }).code
            : undefined;

        console.warn(
          `Azure Translator failed${code ? ` [${code}]` : ""}, falling back to LLM:`,
          azureError instanceof Error ? azureError.message : azureError
        );

        try {
          result = await translateWithLLM(text, sourceLang, targetLang);
          source = "llm";
        } catch (llmError) {
          // Both engines failed — return combined error
          const azureMsg =
            azureError instanceof Error
              ? azureError.message
              : String(azureError);
          const llmMsg =
            llmError instanceof Error ? llmError.message : String(llmError);
          return withSecurityHeaders(
            errorResponse(
              "Both translation engines failed.",
              502,
              "DUAL_ENGINE_FAILURE",
              `Azure: ${azureMsg} | LLM: ${llmMsg}`
            )
          );
        }
      }
    } else {
      // Use LLM as primary translator
      try {
        result = await translateWithLLM(text, sourceLang, targetLang);
        source = "llm";
      } catch (llmError) {
        const llmMsg =
          llmError instanceof Error ? llmError.message : String(llmError);
        return withSecurityHeaders(
          errorResponse(
            "Translation failed. Azure is not configured and LLM translation encountered an error.",
            502,
            "LLM_FAILURE",
            llmMsg
          )
        );
      }
    }

    return withSecurityHeaders(
      NextResponse.json({
        translatedText: result.translatedText,
        detectedLanguage: result.detectedLanguage || null,
        source,
      })
    );
  } catch (error) {
    console.error("Translation error:", error);
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    const code =
      error instanceof Error &&
      "code" in error &&
      typeof (error as Error & { code?: string }).code === "string"
        ? (error as Error & { code: string }).code
        : "INTERNAL_ERROR";
    return withSecurityHeaders(
      errorResponse(
        `Translation failed: ${message}`,
        500,
        code
      )
    );
  }
}

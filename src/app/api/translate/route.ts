import { NextRequest, NextResponse } from "next/server";

const MAX_TEXT_LENGTH = 5000;

interface TranslateRequestBody {
  text: string;
  sourceLang: string;
  targetLang: string;
}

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
    throw new Error("AZURE_TRANSLATOR_KEY is not configured");
  }

  const url = `${endpoint}/translate?api-version=3.0&to=${targetLang}${
    sourceLang !== "auto" ? `&from=${sourceLang}` : ""
  }`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Ocp-Apim-Subscription-Region": region,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([{ text }]),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Azure Translator API error (${response.status}): ${errorBody}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data) || data.length === 0 || !data[0].translations?.[0]) {
    throw new Error("Unexpected response format from Azure Translator");
  }

  const translatedText = data[0].translations[0].text;
  const detectedLanguage = data[0].detectedLanguage?.language;

  return { translatedText, detectedLanguage };
}

async function translateWithLLM(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<{ translatedText: string; detectedLanguage?: string }> {
  const ZAI = (await import("z-ai-web-dev-sdk")).default;
  const zai = await ZAI.create();

  const sourceLangName =
    sourceLang === "auto"
      ? "the language of the source text (auto-detect)"
      : sourceLang;

  const prompt = `You are a professional translator. Translate the following text from ${sourceLangName} to ${targetLang}. 

Rules:
- Provide ONLY the translated text, nothing else
- Do not add explanations, notes, or commentary
- Preserve the original formatting, tone, and style
- If the source and target languages are the same, return the original text unchanged
- If you cannot detect the language or translate, respond with the original text

Text to translate:
${text}`;

  const completion = await zai.chat.completions.create({
    messages: [
      { role: "assistant", content: "You are a professional translator that provides accurate, natural translations." },
      { role: "user", content: prompt },
    ],
    thinking: { type: "disabled" },
  });

  const translatedText = completion.choices[0]?.message?.content?.trim();

  if (!translatedText) {
    throw new Error("LLM returned empty translation");
  }

  return { translatedText, detectedLanguage: sourceLang === "auto" ? undefined : undefined };
}

export async function POST(request: NextRequest) {
  try {
    const body: TranslateRequestBody = await request.json();
    const { text, sourceLang, targetLang } = body;

    // Validation
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text is required and cannot be empty" },
        { status: 400 }
      );
    }

    if (text.length > MAX_TEXT_LENGTH) {
      return NextResponse.json(
        { error: `Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters` },
        { status: 400 }
      );
    }

    if (!targetLang || typeof targetLang !== "string") {
      return NextResponse.json(
        { error: "Target language is required" },
        { status: 400 }
      );
    }

    if (!sourceLang || typeof sourceLang !== "string") {
      return NextResponse.json(
        { error: "Source language is required" },
        { status: 400 }
      );
    }

    // Same language check
    if (sourceLang !== "auto" && sourceLang === targetLang) {
      return NextResponse.json({
        translatedText: text,
        detectedLanguage: null,
        source: "none",
      });
    }

    let result;
    let source: string;

    // Try Azure Translator first if configured
    if (process.env.AZURE_TRANSLATOR_KEY) {
      try {
        result = await translateWithAzure(text, sourceLang, targetLang);
        source = "azure";
      } catch (azureError) {
        console.warn(
          "Azure Translator failed, falling back to LLM:",
          azureError instanceof Error ? azureError.message : azureError
        );
        result = await translateWithLLM(text, sourceLang, targetLang);
        source = "llm";
      }
    } else {
      // Use LLM as primary translator
      result = await translateWithLLM(text, sourceLang, targetLang);
      source = "llm";
    }

    return NextResponse.json({
      translatedText: result.translatedText,
      detectedLanguage: result.detectedLanguage || null,
      source,
    });
  } catch (error) {
    console.error("Translation error:", error);
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json(
      { error: `Translation failed: ${message}` },
      { status: 500 }
    );
  }
}

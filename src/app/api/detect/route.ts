import { NextRequest, NextResponse } from "next/server";

interface DetectRequestBody {
  text: string;
}

async function detectWithAzure(
  text: string
): Promise<{ language: string; score: number }> {
  const key = process.env.AZURE_TRANSLATOR_KEY;
  const region = process.env.AZURE_TRANSLATOR_REGION || "global";
  const endpoint =
    process.env.AZURE_TRANSLATOR_ENDPOINT ||
    "https://api.cognitive.microsofttranslator.com";

  if (!key) {
    throw new Error("AZURE_TRANSLATOR_KEY is not configured");
  }

  const url = `${endpoint}/detect?api-version=3.0`;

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
    throw new Error(`Azure Detect API error (${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("Unexpected response from Azure Detect API");
  }

  return {
    language: data[0].language,
    score: data[0].score,
  };
}

async function detectWithLLM(
  text: string
): Promise<{ language: string; score: number }> {
  const ZAI = (await import("z-ai-web-dev-sdk")).default;
  const zai = await ZAI.create();

  const prompt = `Detect the language of the following text. Respond with ONLY a JSON object with two fields: "language" (ISO 639-1 language code like "en", "fr", "es", "de", etc.) and "score" (confidence between 0 and 1). No other text.

Text: "${text.slice(0, 500)}"`;

  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: "assistant",
        content:
          "You are a language detection expert. Respond with valid JSON only.",
      },
      { role: "user", content: prompt },
    ],
    thinking: { type: "disabled" },
  });

  const content = completion.choices[0]?.message?.content?.trim();
  if (!content) throw new Error("LLM returned empty detection result");

  try {
    const parsed = JSON.parse(content);
    return {
      language: parsed.language || "en",
      score: parsed.score || 0.5,
    };
  } catch {
    return { language: "en", score: 0.5 };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: DetectRequestBody = await request.json();
    const { text } = body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text is required for language detection" },
        { status: 400 }
      );
    }

    let result;

    if (process.env.AZURE_TRANSLATOR_KEY) {
      try {
        result = await detectWithAzure(text);
      } catch {
        result = await detectWithLLM(text);
      }
    } else {
      result = await detectWithLLM(text);
    }

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Detection failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

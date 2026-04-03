import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { TWEAK_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resume, prompt, apiKey } = await req.json();

    if (!resume || !prompt) {
      return NextResponse.json(
        { error: "Resume and prompt are required" },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key is required" },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 0.3,
      max_tokens: 8000,
      messages: [
        { role: "system", content: TWEAK_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Here is my current LaTeX resume:\n\n${resume}\n\n---\n\nPlease apply this change: ${prompt}\n\nReturn only the complete, valid LaTeX code.`,
        },
      ],
    });

    const tweakedResume = completion.choices[0]?.message?.content?.trim();

    if (!tweakedResume) {
      return NextResponse.json(
        { error: "Failed to generate tweaked resume" },
        { status: 500 }
      );
    }

    return NextResponse.json({ result: tweakedResume });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

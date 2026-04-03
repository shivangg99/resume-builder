import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { TAILOR_SYSTEM_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resume, jobDescription, apiKey } = await req.json();

    if (!resume || !jobDescription) {
      return NextResponse.json(
        { error: "Resume and job description are required" },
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
        { role: "system", content: TAILOR_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Here is my current LaTeX resume:\n\n${resume}\n\n---\n\nHere is the job description I want to tailor it for:\n\n${jobDescription}\n\nPlease modify the resume to better match this JD. Return only the complete, valid LaTeX code.`,
        },
      ],
    });

    const tailoredResume = completion.choices[0]?.message?.content?.trim();

    if (!tailoredResume) {
      return NextResponse.json(
        { error: "Failed to generate tailored resume" },
        { status: 500 }
      );
    }

    return NextResponse.json({ result: tailoredResume });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

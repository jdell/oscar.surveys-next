import { NextResponse } from "next/server";
import { z } from "zod";
import { submitSurveyResponse, ApiError } from "@/lib/api";

const schema = z.object({
  token: z.string().min(1),
  selectedAnswerIds: z.array(z.number().int()),
  textResponses: z.array(
    z.object({
      questionId: z.number().int(),
      text: z.string(),
    }),
  ),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Invalid submission", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    await submitSurveyResponse(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { message: "Submission failed", body: error.body },
        { status: error.status },
      );
    }
    return NextResponse.json(
      { message: "Submission failed" },
      { status: 500 },
    );
  }
}

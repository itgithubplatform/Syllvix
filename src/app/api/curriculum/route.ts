import { NextRequest, NextResponse } from "next/server";
import { listCurricula } from "@/lib/repository";
import { curriculumQuerySchema } from "@/lib/validation";
import type { ClassNumber } from "@/lib/types";

export async function GET(req: NextRequest) {
  const raw = {
    board: req.nextUrl.searchParams.get("board") ?? undefined,
    classNumber: req.nextUrl.searchParams.get("class") ?? undefined,
    stream: req.nextUrl.searchParams.get("stream") ?? undefined,
  };

  const parsed = curriculumQuerySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid curriculum query parameters", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const result = await listCurricula({
    board: parsed.data.board,
    classNumber: parsed.data.classNumber as ClassNumber | undefined,
    stream: parsed.data.stream,
  });

  return NextResponse.json(result);
}

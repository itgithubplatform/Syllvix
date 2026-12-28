import { NextRequest, NextResponse } from "next/server";
import { generateTestSchema } from "@/lib/validation";
import { SAMPLE_QUESTIONS } from "@/lib/data/papers";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = generateTestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { board, classNumber, subjectSlug, testLabel, chapterSlugs, targetMarks } = parsed.data;
  const matched = SAMPLE_QUESTIONS.filter(
    (q) =>
      q.board === board &&
      q.classNumber === classNumber &&
      q.subjectSlug === subjectSlug &&
      chapterSlugs.includes(q.chapterSlug),
  );

  const pool =
    matched.length > 0
      ? matched
      : SAMPLE_QUESTIONS.filter((q) => q.classNumber === classNumber);

  const selected = pool.slice(0, 6);
  const totalMarks = selected.reduce((sum, q) => sum + q.marks, 0) || targetMarks;

  return NextResponse.json({
    ok: true,
    isSample: true,
    test: {
      board,
      classNumber,
      subjectSlug,
      testLabel,
      chapterSlugs,
      totalMarks,
      durationMinutes: Math.max(10, Math.round(totalMarks * 1.8)),
      questionIds: selected.map((q) => q.id),
    },
  });
}

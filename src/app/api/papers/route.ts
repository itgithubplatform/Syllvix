import { NextRequest, NextResponse } from "next/server";
import { listPapers } from "@/lib/repository";
import { paperFilterSchema } from "@/lib/validation";
import type { ClassNumber } from "@/lib/types";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const parsed = paperFilterSchema.safeParse({
    board: sp.get("board") ?? undefined,
    classNumber: sp.get("class") ?? undefined,
    semester: sp.get("semester") ?? undefined,
    subject: sp.get("subject") ?? undefined,
    year: sp.get("year") ?? undefined,
    q: sp.get("q") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid paper filter parameters", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const result = await listPapers({
    board: parsed.data.board,
    classNumber: parsed.data.classNumber as ClassNumber | undefined,
    semester: parsed.data.semester,
    subject: parsed.data.subject,
    year: parsed.data.year,
    q: parsed.data.q,
  });

  return NextResponse.json(result);
}

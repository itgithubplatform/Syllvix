import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import {
  boards,
  curricula,
  examPeriods,
  subjects,
  chapters,
  papers as papersTable,
  questions as questionsTable,
  classLevels,
  streams,
  academicSessions,
} from "@/db/schema";
import { SAMPLE_CURRICULA } from "@/lib/data/curricula";
import { SAMPLE_PAPERS, SAMPLE_QUESTIONS } from "@/lib/data/papers";
import type { BoardCode, ClassNumber, CurriculumData, StreamCode } from "@/lib/types";

/**
 * Syllvix Data Repository (SQLite via Drizzle ORM + libSQL).
 * Reads directly from SQLite once seeded; falls back gracefully to sample data
 * if tables are empty so pages never break on a fresh checkout.
 */
export async function listCurricula(filters?: {
  board?: BoardCode;
  classNumber?: ClassNumber;
  stream?: StreamCode;
}) {
  try {
    const boardRows = await db.select().from(boards);
    const classRows = await db.select().from(classLevels);
    const streamRows = await db.select().from(streams);
    const sessionRows = await db.select().from(academicSessions);
    const curRows = await db.select().from(curricula);

    if (curRows.length > 0) {
      const boardById = new Map(boardRows.map((b) => [b.id, b]));
      const classById = new Map(classRows.map((c) => [c.id, c]));
      const streamById = new Map(streamRows.map((s) => [s.id, s]));
      const sessionById = new Map(sessionRows.map((s) => [s.id, s]));

      const assembled: CurriculumData[] = [];
      for (const cur of curRows) {
        const b = boardById.get(cur.boardId);
        const cl = classById.get(cur.classLevelId);
        const st = streamById.get(cur.streamId);
        const se = sessionById.get(cur.sessionId);
        if (!b || !cl || !st || !se) continue;

        if (filters?.board && b.code !== filters.board) continue;
        if (filters?.classNumber && cl.number !== filters.classNumber) continue;
        if (filters?.stream && st.code !== filters.stream) continue;

        const epRows = await db
          .select()
          .from(examPeriods)
          .where(eq(examPeriods.curriculumId, cur.id));
        const subRows = await db
          .select()
          .from(subjects)
          .where(eq(subjects.curriculumId, cur.id));

        const subjectList = [];
        for (const sub of subRows.sort((a, z) => a.sortOrder - z.sortOrder)) {
          const chRows = await db
            .select()
            .from(chapters)
            .where(eq(chapters.subjectId, sub.id));

          subjectList.push({
            id: sub.id,
            slug: sub.slug,
            code: sub.code ?? "",
            name: sub.name,
            nameBn: sub.nameBn ?? sub.name,
            color: sub.accentColor,
            description: sub.description ?? "",
            isCore: sub.isCore,
            chapters: chRows
              .sort((a, z) => a.orderNumber - z.orderNumber)
              .map((ch) => ({
                id: ch.id,
                slug: ch.slug,
                subjectSlug: sub.slug,
                examPeriodNumber: ch.examPeriodNumber,
                orderNumber: ch.orderNumber,
                title: ch.title,
                titleBn: ch.titleBn ?? ch.title,
                summary: ch.summary ?? "",
                summaryBn: ch.summaryBn ?? ch.summary ?? "",
                estimatedMinutes: ch.estimatedMinutes,
                weightageMarks: ch.weightageMarks,
                notes: ch.notesJson ?? [],
                notesBn: ch.notesBnJson ?? [],
                formulas: ch.formulasJson ?? [],
                keyTakeaways: ch.keyTakeawaysJson ?? [],
                practicalNote: ch.practicalNote ?? undefined,
              })),
          });
        }

        assembled.push({
          id: cur.id,
          board: b.code as BoardCode,
          boardFullName: b.fullName,
          classNumber: cl.number as ClassNumber,
          session: se.code,
          stream: st.code as StreamCode,
          streamLabel: st.name,
          usesSemesters: b.usesSemesters,
          examPatternNote: cur.examPatternNote ?? "",
          examPeriods: epRows
            .sort((a, z) => a.sortOrder - z.sortOrder)
            .map((ep) => ({
              id: ep.id,
              number: ep.number,
              type: ep.type,
              name: ep.name,
              nameBn: ep.nameBn ?? ep.name,
              status: ep.status,
              targetWindowLabel: ep.targetWindowLabel ?? "",
              totalMarks: ep.patternJson?.totalMarks ?? 0,
              durationMinutes: ep.patternJson?.durationMinutes ?? 60,
              patternNote: ep.patternJson?.note ?? "",
            })),
          subjects: subjectList,
        });
      }

      return {
        source: "sqlite-drizzle",
        isSample: true,
        curricula: assembled,
      };
    }
  } catch {
    // Graceful fallback when SQLite tables haven't been pushed/seeded yet
  }

  const data = SAMPLE_CURRICULA.filter((c) => {
    if (filters?.board && c.board !== filters.board) return false;
    if (filters?.classNumber && c.classNumber !== filters.classNumber) return false;
    if (filters?.stream && c.stream !== filters.stream) return false;
    return true;
  });

  return {
    source: "sample_fallback",
    isSample: true,
    curricula: data,
  };
}

export async function listPapers(filters?: {
  board?: BoardCode;
  classNumber?: ClassNumber;
  semester?: number;
  subject?: string;
  year?: number;
  q?: string;
}) {
  const query = filters?.q?.trim().toLowerCase();

  try {
    const conds = [];
    if (filters?.board) conds.push(eq(papersTable.boardCode, filters.board));
    if (filters?.classNumber) conds.push(eq(papersTable.classNumber, filters.classNumber));
    if (typeof filters?.semester === "number" && filters.semester > 0) {
      conds.push(eq(papersTable.semesterNumber, filters.semester));
    }
    if (filters?.subject) conds.push(eq(papersTable.subjectSlug, filters.subject));
    if (filters?.year) conds.push(eq(papersTable.year, filters.year));

    const rows =
      conds.length > 0
        ? await db.select().from(papersTable).where(and(...conds))
        : await db.select().from(papersTable);

    if (rows.length > 0 || conds.length > 0) {
      const mapped = rows
        .map((p) => ({
          id: p.id,
          title: p.title,
          board: p.boardCode as BoardCode,
          classNumber: p.classNumber as ClassNumber,
          session: p.sessionCode,
          semesterNumber: p.semesterNumber,
          semesterLabel: p.semesterLabel,
          subjectSlug: p.subjectSlug,
          subjectName: p.subjectName,
          sourceType: p.sourceType,
          year: p.year,
          totalMarks: p.totalMarks,
          durationMinutes: p.durationMinutes,
          medium: p.medium,
          allowOnlineAttempt: p.allowOnlineAttempt,
          licenceNote: p.licenceNote,
          questionIds: p.questionIdsJson ?? [],
        }))
        .filter(
          (p) =>
            !query ||
            p.title.toLowerCase().includes(query) ||
            p.subjectName.toLowerCase().includes(query),
        );

      return { source: "sqlite-drizzle", isSample: true, papers: mapped };
    }
  } catch {
    // Graceful fallback
  }

  const papers = SAMPLE_PAPERS.filter((p) => {
    if (filters?.board && p.board !== filters.board) return false;
    if (filters?.classNumber && p.classNumber !== filters.classNumber) return false;
    if (
      typeof filters?.semester === "number" &&
      filters.semester > 0 &&
      p.semesterNumber !== filters.semester
    ) {
      return false;
    }
    if (filters?.subject && p.subjectSlug !== filters.subject) return false;
    if (filters?.year && p.year !== filters.year) return false;
    if (
      query &&
      !p.title.toLowerCase().includes(query) &&
      !p.subjectName.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });

  return { source: "sample_fallback", isSample: true, papers };
}

export async function getPaperWithQuestions(paperId: string) {
  try {
    const [paper] = await db
      .select()
      .from(papersTable)
      .where(eq(papersTable.id, paperId));
    if (paper) {
      const qs = await db
        .select()
        .from(questionsTable)
        .where(eq(questionsTable.paperId, paper.id));
      return { paper, questions: qs };
    }
  } catch {
    // fallback below
  }

  const paper = SAMPLE_PAPERS.find((p) => p.id === paperId);
  if (!paper) return null;
  const questions = SAMPLE_QUESTIONS.filter((q) => paper.questionIds.includes(q.id));
  return { paper, questions };
}

export async function checkDatabaseHealth() {
  try {
    const rows = await db.select({ code: boards.code }).from(boards);
    return {
      dialect: "sqlite",
      driver: "@libsql/client",
      connected: true,
      seededBoards: rows.map((r) => r.code),
      mode: rows.length > 0 ? "sqlite-drizzle-seeded" : "sqlite-empty",
    };
  } catch (err) {
    return {
      dialect: "sqlite",
      driver: "@libsql/client",
      connected: false,
      mode: "sample-fallback",
      detail: err instanceof Error ? err.message : "Database unavailable",
    };
  }
}

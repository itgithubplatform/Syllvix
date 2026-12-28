import "dotenv/config";
import { db } from "./index";
import {
  boards,
  academicSessions,
  classLevels,
  streams,
  curricula,
  examPeriods,
  subjects,
  chapters,
  papers,
  questions,
} from "./schema";
import {
  SAMPLE_CURRICULA,
  SAMPLE_SESSIONS,
  SAMPLE_STREAMS,
} from "../lib/data/curricula";
import { SAMPLE_PAPERS, SAMPLE_QUESTIONS } from "../lib/data/papers";

async function seed() {
  console.log("Seeding Syllvix sample curricula, papers & questions into SQLite...");

  // 1. Boards
  await db
    .insert(boards)
    .values([
      {
        id: "board-wbbse",
        code: "WBBSE",
        name: "WBBSE",
        fullName: "West Bengal Board of Secondary Education",
        usesSemesters: false,
      },
      {
        id: "board-wbchse",
        code: "WBCHSE",
        name: "WBCHSE",
        fullName: "West Bengal Council of Higher Secondary Education",
        usesSemesters: true,
      },
    ])
    .onConflictDoNothing();

  // 2. Sessions
  await db
    .insert(academicSessions)
    .values(
      SAMPLE_SESSIONS.map((s) => ({
        id: `session-${s.code}`,
        code: s.code,
        label: s.label,
        isCurrent: s.isCurrent,
      })),
    )
    .onConflictDoNothing();

  // 3. Class levels
  await db
    .insert(classLevels)
    .values([
      { id: "class-10", number: 10, label: "Class 10", trackLabel: "Madhyamik" },
      { id: "class-11", number: 11, label: "Class 11", trackLabel: "Semester" },
      { id: "class-12", number: 12, label: "Class 12", trackLabel: "HS Final" },
    ])
    .onConflictDoNothing();

  // 4. Streams
  await db
    .insert(streams)
    .values([
      { id: "stream-general", code: "general", name: "Madhyamik (Core)", nameBn: "মাধ্যমিক" },
      ...SAMPLE_STREAMS.map((st) => ({
        id: `stream-${st.code}`,
        code: st.code,
        name: st.label,
        nameBn: st.labelBn,
      })),
    ])
    .onConflictDoNothing();

  // 5. Curricula, Exam Periods, Subjects & Chapters
  for (const c of SAMPLE_CURRICULA) {
    const boardId = c.board === "WBBSE" ? "board-wbbse" : "board-wbchse";
    const sessionId = `session-${c.session}`;
    const classLevelId = `class-${c.classNumber}`;
    const streamId = `stream-${c.stream}`;

    await db
      .insert(curricula)
      .values({
        id: c.id,
        slug: c.id,
        boardId,
        sessionId,
        classLevelId,
        streamId,
        examPatternNote: c.examPatternNote,
        isSampleData: true,
      })
      .onConflictDoNothing();

    for (const [idx, ep] of c.examPeriods.entries()) {
      await db
        .insert(examPeriods)
        .values({
          id: ep.id,
          curriculumId: c.id,
          slug: ep.id,
          number: ep.number,
          type: ep.type,
          name: ep.name,
          nameBn: ep.nameBn,
          status: ep.status,
          sortOrder: idx,
          targetWindowLabel: ep.targetWindowLabel,
          patternJson: {
            totalMarks: ep.totalMarks,
            durationMinutes: ep.durationMinutes,
            note: ep.patternNote,
          },
        })
        .onConflictDoNothing();
    }

    for (const [sIdx, sub] of c.subjects.entries()) {
      await db
        .insert(subjects)
        .values({
          id: sub.id,
          curriculumId: c.id,
          slug: sub.slug,
          code: sub.code,
          name: sub.name,
          nameBn: sub.nameBn,
          description: sub.description,
          accentColor: sub.color,
          isCore: sub.isCore,
          sortOrder: sIdx,
        })
        .onConflictDoNothing();

      for (const ch of sub.chapters) {
        const period = c.examPeriods.find((p) => p.number === ch.examPeriodNumber);
        await db
          .insert(chapters)
          .values({
            id: ch.id,
            subjectId: sub.id,
            examPeriodId: period?.id ?? null,
            examPeriodNumber: ch.examPeriodNumber,
            slug: ch.slug,
            orderNumber: ch.orderNumber,
            title: ch.title,
            titleBn: ch.titleBn,
            summary: ch.summary,
            summaryBn: ch.summaryBn,
            estimatedMinutes: ch.estimatedMinutes,
            weightageMarks: ch.weightageMarks,
            notesJson: ch.notes,
            notesBnJson: ch.notesBn,
            formulasJson: ch.formulas,
            keyTakeawaysJson: ch.keyTakeaways,
            practicalNote: ch.practicalNote ?? null,
            isSampleContent: true,
          })
          .onConflictDoNothing();
      }
    }
  }

  // 6. Papers
  for (const p of SAMPLE_PAPERS) {
    await db
      .insert(papers)
      .values({
        id: p.id,
        slug: p.id,
        boardCode: p.board,
        classNumber: p.classNumber,
        sessionCode: p.session,
        semesterNumber: p.semesterNumber,
        semesterLabel: p.semesterLabel,
        subjectSlug: p.subjectSlug,
        subjectName: p.subjectName,
        title: p.title,
        sourceType: p.sourceType,
        year: p.year,
        totalMarks: p.totalMarks,
        durationMinutes: p.durationMinutes,
        medium: p.medium,
        licenceNote: p.licenceNote,
        allowOnlineAttempt: p.allowOnlineAttempt,
        questionIdsJson: p.questionIds,
      })
      .onConflictDoNothing();
  }

  // 7. Questions
  for (const q of SAMPLE_QUESTIONS) {
    await db
      .insert(questions)
      .values({
        id: q.id,
        paperId: q.paperId,
        boardCode: q.board,
        classNumber: q.classNumber,
        semesterNumber: q.semesterNumber,
        subjectSlug: q.subjectSlug,
        subjectName: q.subjectName,
        chapterSlug: q.chapterSlug,
        chapterTitle: q.chapterTitle,
        questionNumber: q.questionNumber,
        type: q.type,
        difficulty: q.difficulty,
        marks: q.marks,
        year: q.year,
        prompt: q.prompt,
        promptBn: q.promptBn,
        optionsJson: q.options ?? null,
        correctOptionId: q.correctOptionId ?? null,
        modelAnswer: q.modelAnswer,
        modelAnswerBn: q.modelAnswerBn,
        explanation: q.explanation,
        explanationBn: q.explanationBn,
        markingPointsJson: q.markingPoints,
        similarQuestionIdsJson: q.similarQuestionIds,
      })
      .onConflictDoNothing();
  }

  console.log(
    `Done! Seeded ${SAMPLE_CURRICULA.length} curricula, ${SAMPLE_PAPERS.length} papers, and ${SAMPLE_QUESTIONS.length} questions into SQLite.`,
  );
  process.exit(0);
}

seed().catch((err) => {
  console.error("SQLite seed failed:", err);
  process.exit(1);
});

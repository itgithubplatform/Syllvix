import {
  sqliteTable,
  text,
  integer,
  uniqueIndex,
  index,
} from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

/**
 * Syllvix — SQLite Schema (Drizzle ORM + libSQL)
 *
 * Key architecture rules:
 * 1. Zero hardcoded boards, semesters, sessions, exam patterns, or chapters in UI.
 * 2. WBBSE (Class 10 annual Madhyamik) and WBCHSE (Class 11–12 semester HS) maintain
 *    separate curriculum rows with editable exam_periods and pattern JSON.
 * 3. Auth is intentionally NOT integrated yet; workspaceId is an opaque profile key
 *    ready to link to a future users table.
 */

/* -------------------------------------------------------------------------- */
/* Core Academic Hierarchy                                                    */
/* -------------------------------------------------------------------------- */

export const boards = sqliteTable("boards", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(), // "WBBSE" | "WBCHSE"
  name: text("name").notNull(),
  fullName: text("full_name").notNull(),
  region: text("region").notNull().default("West Bengal"),
  usesSemesters: integer("uses_semesters", { mode: "boolean" }).notNull().default(false),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const academicSessions = sqliteTable("academic_sessions", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(), // "2026-27"
  label: text("label").notNull(),
  isCurrent: integer("is_current", { mode: "boolean" }).notNull().default(false),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const classLevels = sqliteTable("class_levels", {
  id: text("id").primaryKey(),
  number: integer("number").notNull().unique(), // 10, 11, 12
  label: text("label").notNull(),
  trackLabel: text("track_label").notNull(), // "Madhyamik" | "Semester" | "HS Final"
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const streams = sqliteTable("streams", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(), // "general" | "science" | "commerce" | "humanities"
  name: text("name").notNull(),
  nameBn: text("name_bn"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
});

export const curricula = sqliteTable(
  "curricula",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    boardId: text("board_id")
      .notNull()
      .references(() => boards.id, { onDelete: "restrict" }),
    classLevelId: text("class_level_id")
      .notNull()
      .references(() => classLevels.id, { onDelete: "restrict" }),
    sessionId: text("session_id")
      .notNull()
      .references(() => academicSessions.id, { onDelete: "restrict" }),
    streamId: text("stream_id")
      .notNull()
      .references(() => streams.id, { onDelete: "restrict" }),
    version: text("version").notNull().default("1.0"),
    examPatternNote: text("exam_pattern_note"),
    isSampleData: integer("is_sample_data", { mode: "boolean" }).notNull().default(true),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [
    uniqueIndex("curricula_unique_idx").on(
      t.boardId,
      t.classLevelId,
      t.sessionId,
      t.streamId,
      t.version,
    ),
  ],
);

export const examPeriods = sqliteTable(
  "exam_periods",
  {
    id: text("id").primaryKey(),
    curriculumId: text("curriculum_id")
      .notNull()
      .references(() => curricula.id, { onDelete: "cascade" }),
    slug: text("slug").notNull().unique(),
    number: integer("number").notNull(),
    type: text("type", {
      enum: ["annual", "semester", "school_test", "pre_test", "practical"],
    }).notNull(),
    name: text("name").notNull(),
    nameBn: text("name_bn"),
    status: text("status", { enum: ["completed", "current", "upcoming"] })
      .notNull()
      .default("upcoming"),
    sortOrder: integer("sort_order").notNull().default(0),
    targetWindowLabel: text("target_window_label"),
    patternJson: text("pattern_json", { mode: "json" }).$type<{
      totalMarks?: number;
      durationMinutes?: number;
      note?: string;
    }>(),
    isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  },
  (t) => [index("exam_periods_curriculum_idx").on(t.curriculumId)],
);

export const subjects = sqliteTable(
  "subjects",
  {
    id: text("id").primaryKey(),
    curriculumId: text("curriculum_id")
      .notNull()
      .references(() => curricula.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    code: text("code"),
    name: text("name").notNull(),
    nameBn: text("name_bn"),
    description: text("description"),
    accentColor: text("accent_color").notNull().default("#2563EB"),
    isCore: integer("is_core", { mode: "boolean" }).notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [
    uniqueIndex("subjects_curriculum_slug_idx").on(t.curriculumId, t.slug),
  ],
);

export const chapters = sqliteTable(
  "chapters",
  {
    id: text("id").primaryKey(),
    subjectId: text("subject_id")
      .notNull()
      .references(() => subjects.id, { onDelete: "cascade" }),
    examPeriodId: text("exam_period_id").references(() => examPeriods.id, {
      onDelete: "set null",
    }),
    examPeriodNumber: integer("exam_period_number").notNull().default(1),
    slug: text("slug").notNull(),
    orderNumber: integer("order_number").notNull(),
    title: text("title").notNull(),
    titleBn: text("title_bn"),
    summary: text("summary"),
    summaryBn: text("summary_bn"),
    estimatedMinutes: integer("estimated_minutes").notNull().default(45),
    weightageMarks: integer("weightage_marks").notNull().default(0),
    notesJson: text("notes_json", { mode: "json" }).$type<string[]>(),
    notesBnJson: text("notes_bn_json", { mode: "json" }).$type<string[]>(),
    formulasJson: text("formulas_json", { mode: "json" }).$type<
      { label: string; expression: string; note: string }[]
    >(),
    keyTakeawaysJson: text("key_takeaways_json", { mode: "json" }).$type<string[]>(),
    practicalNote: text("practical_note"),
    isSampleContent: integer("is_sample_content", { mode: "boolean" }).notNull().default(true),
    status: text("status", { enum: ["draft", "reviewed", "published"] })
      .notNull()
      .default("published"),
  },
  (t) => [index("chapters_subject_idx").on(t.subjectId)],
);

/* -------------------------------------------------------------------------- */
/* Resources, Papers & Question Intelligence                                  */
/* -------------------------------------------------------------------------- */

export const resources = sqliteTable(
  "resources",
  {
    id: text("id").primaryKey(),
    chapterId: text("chapter_id")
      .notNull()
      .references(() => chapters.id, { onDelete: "cascade" }),
    medium: text("medium", { enum: ["en", "bn"] }).notNull().default("en"),
    type: text("type", {
      enum: [
        "note",
        "solution",
        "formula_sheet",
        "book_guide",
        "practical",
        "project",
        "revision_pack",
      ],
    }).notNull(),
    title: text("title").notNull(),
    contentMarkdown: text("content_markdown"),
    fileUrl: text("file_url"),
    authorLabel: text("author_label").notNull().default("Syllvix Editorial Sample"),
    licenceNote: text("licence_note").notNull().default("Original sample content"),
    reviewStatus: text("review_status", { enum: ["draft", "reviewed", "published"] })
      .notNull()
      .default("reviewed"),
    createdAt: text("created_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [index("resources_chapter_idx").on(t.chapterId)],
);

export const papers = sqliteTable(
  "papers",
  {
    id: text("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    boardCode: text("board_code").notNull(),
    classNumber: integer("class_number").notNull(),
    sessionCode: text("session_code").notNull().default("2026-27"),
    semesterNumber: integer("semester_number").notNull().default(0),
    semesterLabel: text("semester_label").notNull(),
    subjectSlug: text("subject_slug").notNull(),
    subjectName: text("subject_name").notNull(),
    title: text("title").notNull(),
    sourceType: text("source_type").notNull().default("model_sample"),
    year: integer("year").notNull(),
    totalMarks: integer("total_marks").notNull(),
    durationMinutes: integer("duration_minutes").notNull().default(90),
    medium: text("medium", { enum: ["en", "bn"] }).notNull().default("en"),
    licenceNote: text("licence_note").notNull().default("Original sample questions"),
    allowOnlineAttempt: integer("allow_online_attempt", { mode: "boolean" })
      .notNull()
      .default(true),
    questionIdsJson: text("question_ids_json", { mode: "json" }).$type<string[]>(),
    reviewStatus: text("review_status", { enum: ["draft", "reviewed", "published"] })
      .notNull()
      .default("reviewed"),
    createdAt: text("created_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [index("papers_board_class_idx").on(t.boardCode, t.classNumber)],
);

export const questions = sqliteTable(
  "questions",
  {
    id: text("id").primaryKey(),
    paperId: text("paper_id").references(() => papers.id, { onDelete: "set null" }),
    boardCode: text("board_code").notNull(),
    classNumber: integer("class_number").notNull(),
    semesterNumber: integer("semester_number").notNull().default(0),
    subjectSlug: text("subject_slug").notNull(),
    subjectName: text("subject_name").notNull(),
    chapterSlug: text("chapter_slug").notNull(),
    chapterTitle: text("chapter_title").notNull(),
    questionNumber: text("question_number").notNull(),
    type: text("type", {
      enum: ["mcq", "very_short", "short", "long", "numerical"],
    }).notNull(),
    difficulty: text("difficulty", {
      enum: ["foundation", "standard", "challenge"],
    })
      .notNull()
      .default("standard"),
    marks: integer("marks").notNull(),
    year: integer("year").notNull(),
    prompt: text("prompt").notNull(),
    promptBn: text("prompt_bn"),
    optionsJson: text("options_json", { mode: "json" }).$type<
      { id: string; text: string; textBn?: string }[]
    >(),
    correctOptionId: text("correct_option_id"),
    modelAnswer: text("model_answer").notNull(),
    modelAnswerBn: text("model_answer_bn"),
    explanation: text("explanation").notNull(),
    explanationBn: text("explanation_bn"),
    markingPointsJson: text("marking_points_json", { mode: "json" }).$type<string[]>(),
    similarQuestionIdsJson: text("similar_question_ids_json", { mode: "json" }).$type<string[]>(),
    reviewStatus: text("review_status", { enum: ["draft", "reviewed", "published"] })
      .notNull()
      .default("reviewed"),
    createdAt: text("created_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [
    index("questions_chapter_idx").on(t.chapterSlug),
    index("questions_paper_idx").on(t.paperId),
  ],
);

/* -------------------------------------------------------------------------- */
/* Tests, Attempts, Progress & Mistake Notebook (Auth-ready workspaceId)      */
/* -------------------------------------------------------------------------- */

export const tests = sqliteTable("tests", {
  id: text("id").primaryKey(),
  workspaceId: text("workspace_id").notNull(),
  boardCode: text("board_code").notNull(),
  classNumber: integer("class_number").notNull(),
  subjectSlug: text("subject_slug").notNull(),
  title: text("title").notNull(),
  testLabel: text("test_label").notNull(),
  totalMarks: integer("total_marks").notNull(),
  durationMinutes: integer("duration_minutes").notNull(),
  chapterSlugsJson: text("chapter_slugs_json", { mode: "json" }).$type<string[]>().notNull(),
  questionIdsJson: text("question_ids_json", { mode: "json" }).$type<string[]>().notNull(),
  createdAt: text("created_at")
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const attempts = sqliteTable(
  "attempts",
  {
    id: text("id").primaryKey(),
    testId: text("test_id")
      .notNull()
      .references(() => tests.id, { onDelete: "cascade" }),
    workspaceId: text("workspace_id").notNull(),
    startedAt: text("started_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
    submittedAt: text("submitted_at"),
    scoreAwarded: integer("score_awarded").default(0),
    totalMarks: integer("total_marks").notNull(),
    responsesJson: text("responses_json", { mode: "json" }).$type<
      Record<
        string,
        {
          selectedOptionId?: string;
          writtenAnswer?: string;
          selfMarks?: number;
          flagged?: boolean;
        }
      >
    >(),
  },
  (t) => [index("attempts_workspace_idx").on(t.workspaceId)],
);

export const chapterProgress = sqliteTable(
  "chapter_progress",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspace_id").notNull(),
    chapterId: text("chapter_id")
      .notNull()
      .references(() => chapters.id, { onDelete: "cascade" }),
    status: text("status", {
      enum: ["not_started", "in_progress", "revised", "mastered"],
    })
      .notNull()
      .default("not_started"),
    confidenceScore: integer("confidence_score").default(0),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [
    uniqueIndex("chapter_progress_unique_idx").on(t.workspaceId, t.chapterId),
  ],
);

export const mistakeEntries = sqliteTable(
  "mistake_entries",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspace_id").notNull(),
    questionId: text("question_id").references(() => questions.id, {
      onDelete: "set null",
    }),
    subjectName: text("subject_name").notNull(),
    chapterTitle: text("chapter_title").notNull(),
    prompt: text("prompt").notNull(),
    note: text("note").notNull(),
    correctHint: text("correct_hint"),
    category: text("category", {
      enum: [
        "conceptual",
        "calculation",
        "incomplete",
        "formula",
        "forgotten_fact",
        "time_management",
      ],
    }).notNull(),
    resolved: integer("resolved", { mode: "boolean" }).notNull().default(false),
    reattemptCount: integer("reattempt_count").notNull().default(0),
    createdAt: text("created_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [index("mistakes_workspace_idx").on(t.workspaceId)],
);

export const studyTasks = sqliteTable(
  "study_tasks",
  {
    id: text("id").primaryKey(),
    workspaceId: text("workspace_id").notNull(),
    subjectName: text("subject_name").notNull(),
    chapterTitle: text("chapter_title"),
    title: text("title").notNull(),
    dayLabel: text("day_label").notNull(),
    durationMinutes: integer("duration_minutes").notNull().default(30),
    completed: integer("completed", { mode: "boolean" }).notNull().default(false),
    priority: text("priority").notNull().default("normal"),
    createdAt: text("created_at")
      .notNull()
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => [index("study_tasks_workspace_idx").on(t.workspaceId)],
);

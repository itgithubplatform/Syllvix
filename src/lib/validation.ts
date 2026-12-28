import { z } from "zod";

export const boardSchema = z.enum(["WBBSE", "WBCHSE"]);
export const classNumberSchema = z.coerce.number().refine((n) => n === 10 || n === 11 || n === 12, {
  message: "Class must be 10, 11, or 12",
});
export const streamSchema = z.enum(["general", "science", "commerce", "humanities"]);
export const mediumSchema = z.enum(["en", "bn"]);

export const curriculumQuerySchema = z.object({
  board: boardSchema.optional(),
  classNumber: classNumberSchema.optional(),
  stream: streamSchema.optional(),
});

export const paperFilterSchema = z.object({
  board: boardSchema.optional(),
  classNumber: classNumberSchema.optional(),
  semester: z.coerce.number().int().min(0).max(4).optional(),
  subject: z.string().max(64).optional(),
  year: z.coerce.number().int().min(2015).max(2030).optional(),
  q: z.string().max(120).optional(),
});

export const generateTestSchema = z.object({
  board: boardSchema,
  classNumber: classNumberSchema,
  stream: streamSchema.default("general"),
  subjectSlug: z.string().min(1).max(64),
  testLabel: z.string().min(1).max(60),
  chapterSlugs: z.array(z.string().min(1).max(64)).min(1).max(12),
  targetMarks: z.coerce.number().int().min(10).max(100),
});

export const createMistakeSchema = z.object({
  subjectName: z.string().min(1).max(80),
  chapterTitle: z.string().min(1).max(120),
  prompt: z.string().min(3).max(500),
  userNote: z.string().min(1).max(500),
  correctHint: z.string().max(500).default(""),
  category: z.enum([
    "conceptual",
    "calculation",
    "incomplete",
    "formula",
    "forgotten_fact",
    "time_management",
  ]),
});

export const createTaskSchema = z.object({
  title: z.string().min(2).max(120),
  subjectName: z.string().min(1).max(60),
  day: z.enum(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]),
  durationMinutes: z.coerce.number().int().min(10).max(240),
  priority: z.enum(["high", "normal"]).default("normal"),
});

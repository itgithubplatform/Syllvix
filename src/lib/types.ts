export type BoardCode = "WBBSE" | "WBCHSE";
export type ClassNumber = 10 | 11 | 12;
export type MediumCode = "en" | "bn";
export type StreamCode = "general" | "science" | "commerce" | "humanities";
export type MistakeCategory =
  | "conceptual"
  | "calculation"
  | "incomplete"
  | "formula"
  | "forgotten_fact"
  | "time_management";

export type ProgressStatus = "not_started" | "in_progress" | "revised" | "mastered";

export interface ExamPeriodData {
  id: string;
  number: number;
  type: "annual" | "semester" | "school_test" | "pre_test" | "practical";
  name: string;
  nameBn: string;
  status: "completed" | "current" | "upcoming";
  targetWindowLabel: string;
  totalMarks: number;
  durationMinutes: number;
  patternNote: string;
}

export interface ChapterData {
  id: string;
  slug: string;
  subjectSlug: string;
  examPeriodNumber: number;
  orderNumber: number;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  estimatedMinutes: number;
  weightageMarks: number;
  notes: string[];
  notesBn: string[];
  formulas: { label: string; expression: string; note: string }[];
  keyTakeaways: string[];
  practicalNote?: string;
}

export interface SubjectData {
  id: string;
  slug: string;
  code: string;
  name: string;
  nameBn: string;
  color: string;
  description: string;
  isCore: boolean;
  chapters: ChapterData[];
}

export interface CurriculumData {
  id: string;
  board: BoardCode;
  boardFullName: string;
  classNumber: ClassNumber;
  session: string;
  stream: StreamCode;
  streamLabel: string;
  usesSemesters: boolean;
  examPatternNote: string;
  examPeriods: ExamPeriodData[];
  subjects: SubjectData[];
}

export interface QuestionOption {
  id: string;
  text: string;
  textBn?: string;
}

export interface PaperQuestion {
  id: string;
  paperId: string;
  board: BoardCode;
  classNumber: ClassNumber;
  semesterNumber: number;
  subjectSlug: string;
  subjectName: string;
  chapterSlug: string;
  chapterTitle: string;
  questionNumber: string;
  type: "mcq" | "very_short" | "short" | "long" | "numerical";
  difficulty: "foundation" | "standard" | "challenge";
  marks: number;
  year: number;
  prompt: string;
  promptBn: string;
  options?: QuestionOption[];
  correctOptionId?: string;
  modelAnswer: string;
  modelAnswerBn: string;
  explanation: string;
  explanationBn: string;
  markingPoints: string[];
  similarQuestionIds: string[];
}

export interface QuestionPaper {
  id: string;
  title: string;
  board: BoardCode;
  classNumber: ClassNumber;
  session: string;
  semesterNumber: number;
  semesterLabel: string;
  subjectSlug: string;
  subjectName: string;
  sourceType: "model_sample" | "pyq_sample" | "school_test_sample" | "teacher_set";
  year: number;
  totalMarks: number;
  durationMinutes: number;
  medium: MediumCode;
  allowOnlineAttempt: boolean;
  licenceNote: string;
  questionIds: string[];
}

export interface GeneratedTest {
  id: string;
  title: string;
  testLabel: string;
  board: BoardCode;
  classNumber: ClassNumber;
  subjectSlug: string;
  subjectName: string;
  chapterSlugs: string[];
  totalMarks: number;
  durationMinutes: number;
  questionIds: string[];
  createdAt: string;
}

export interface TestAttemptState {
  testId: string;
  startedAt: string;
  endsAt: string;
  submittedAt?: string;
  responses: Record<
    string,
    {
      selectedOptionId?: string;
      writtenAnswer?: string;
      selfMarks?: number;
      flagged?: boolean;
    }
  >;
  scoreAwarded?: number;
  totalMarks?: number;
}

export interface MistakeItem {
  id: string;
  questionId?: string;
  subjectName: string;
  chapterTitle: string;
  prompt: string;
  userNote: string;
  correctHint: string;
  category: MistakeCategory;
  resolved: boolean;
  reattempts: number;
  createdAt: string;
}

export interface StudyTaskItem {
  id: string;
  subjectName: string;
  chapterTitle?: string;
  title: string;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
  durationMinutes: number;
  completed: boolean;
  priority: "high" | "normal";
}

export interface AcademicProfile {
  isConfigured: boolean;
  board: BoardCode;
  classNumber: ClassNumber;
  session: string;
  medium: MediumCode;
  stream: StreamCode;
  selectedSubjectSlugs: string[];
  activeSemesterNumber: number;
}

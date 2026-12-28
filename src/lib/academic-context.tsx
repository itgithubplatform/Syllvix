"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import type {
  AcademicProfile,
  BoardCode,
  ClassNumber,
  CurriculumData,
  GeneratedTest,
  MediumCode,
  MistakeItem,
  ProgressStatus,
  StreamCode,
  StudyTaskItem,
  TestAttemptState,
} from "@/lib/types";
import { getCurriculumFor } from "@/lib/data/curricula";
import { INITIAL_SAMPLE_MISTAKES, INITIAL_SAMPLE_TASKS } from "@/lib/data/calendar";
import { createClientId } from "@/lib/utils";

/**
 * Auth-free local academic workspace state.
 * Stores selections, chapter progress, tasks, mistakes, custom tests, and attempts
 * cleanly in localStorage until backend authentication is added later.
 */
interface StoredWorkspace {
  profile: AcademicProfile;
  chapterProgress: Record<string, ProgressStatus>;
  bookmarkedChapters: string[];
  savedQuestions: string[];
  tasks: StudyTaskItem[];
  mistakes: MistakeItem[];
  generatedTests: GeneratedTest[];
  attempts: Record<string, TestAttemptState>;
}

const STORAGE_KEY = "academic-os:workspace:v1";

const DEFAULT_PROFILE: AcademicProfile = {
  isConfigured: false,
  board: "WBBSE",
  classNumber: 10,
  session: "2026-27",
  medium: "en",
  stream: "general",
  selectedSubjectSlugs: [
    "mathematics",
    "physical-science",
    "life-science",
    "history",
    "geography",
  ],
  activeSemesterNumber: 2,
};

const DEFAULT_CHAPTER_PROGRESS: Record<string, ProgressStatus> = {
  "ch-10-math-1": "mastered",
  "ch-10-math-2": "revised",
  "ch-10-math-3": "in_progress",
  "ch-10-phs-1": "revised",
  "ch-10-phs-2": "in_progress",
  "ch-10-lsc-1": "mastered",
  "ch-10-his-1": "in_progress",
  "ch-11-phy-1": "mastered",
  "ch-11-phy-2": "revised",
  "ch-11-phy-3": "in_progress",
  "ch-11-che-1": "mastered",
  "ch-12-phy-1": "mastered",
  "ch-12-phy-2": "in_progress",
};

const DEFAULT_WORKSPACE: StoredWorkspace = {
  profile: DEFAULT_PROFILE,
  chapterProgress: DEFAULT_CHAPTER_PROGRESS,
  bookmarkedChapters: ["ch-10-math-3", "ch-11-phy-3"],
  savedQuestions: ["q-10-math-2", "q-11-phy-2"],
  tasks: INITIAL_SAMPLE_TASKS,
  mistakes: INITIAL_SAMPLE_MISTAKES,
  generatedTests: [],
  attempts: {},
};

interface AcademicContextValue {
  hydrated: boolean;
  profile: AcademicProfile;
  curriculum: CurriculumData;
  chapterProgress: Record<string, ProgressStatus>;
  bookmarkedChapters: string[];
  savedQuestions: string[];
  tasks: StudyTaskItem[];
  mistakes: MistakeItem[];
  generatedTests: GeneratedTest[];
  attempts: Record<string, TestAttemptState>;
  updateProfile: (patch: Partial<AcademicProfile>) => void;
  setClassQuick: (classNumber: ClassNumber, stream?: StreamCode) => void;
  setMedium: (medium: MediumCode) => void;
  setChapterStatus: (chapterId: string, status: ProgressStatus) => void;
  toggleBookmarkChapter: (chapterId: string) => void;
  toggleSaveQuestion: (questionId: string) => void;
  toggleTask: (taskId: string) => void;
  addTask: (task: Omit<StudyTaskItem, "id" | "completed">) => void;
  deleteTask: (taskId: string) => void;
  addMistake: (mistake: Omit<MistakeItem, "id" | "createdAt" | "reattempts" | "resolved">) => void;
  toggleMistakeResolved: (id: string) => void;
  incrementMistakeReattempt: (id: string) => void;
  deleteMistake: (id: string) => void;
  saveGeneratedTest: (test: GeneratedTest) => void;
  saveAttempt: (attempt: TestAttemptState) => void;
  resetDemoData: () => void;
}

const AcademicContext = createContext<AcademicContextValue | null>(null);

export function AcademicProvider({ children }: { children: React.ReactNode }) {
  const [workspace, setWorkspace] = useState<StoredWorkspace>(DEFAULT_WORKSPACE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredWorkspace>;
        setWorkspace({
          profile: { ...DEFAULT_PROFILE, ...parsed.profile },
          chapterProgress: { ...DEFAULT_CHAPTER_PROGRESS, ...parsed.chapterProgress },
          bookmarkedChapters: Array.isArray(parsed.bookmarkedChapters)
            ? parsed.bookmarkedChapters
            : DEFAULT_WORKSPACE.bookmarkedChapters,
          savedQuestions: Array.isArray(parsed.savedQuestions)
            ? parsed.savedQuestions
            : DEFAULT_WORKSPACE.savedQuestions,
          tasks: Array.isArray(parsed.tasks) ? parsed.tasks : INITIAL_SAMPLE_TASKS,
          mistakes: Array.isArray(parsed.mistakes)
            ? parsed.mistakes
            : INITIAL_SAMPLE_MISTAKES,
          generatedTests: Array.isArray(parsed.generatedTests)
            ? parsed.generatedTests
            : [],
          attempts: parsed.attempts ?? {},
        });
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((updater: (prev: StoredWorkspace) => StoredWorkspace) => {
    setWorkspace((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }, []);

  const curriculum = useMemo(
    () => getCurriculumFor(workspace.profile.classNumber, workspace.profile.stream),
    [workspace.profile.classNumber, workspace.profile.stream],
  );

  const updateProfile = useCallback(
    (patch: Partial<AcademicProfile>) => {
      persist((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    [persist],
  );

  const setClassQuick = useCallback(
    (classNumber: ClassNumber, stream?: StreamCode) => {
      const board: BoardCode = classNumber === 10 ? "WBBSE" : "WBCHSE";
      const resolvedStream: StreamCode =
        classNumber === 10 ? "general" : stream && stream !== "general" ? stream : "science";
      const nextCurriculum = getCurriculumFor(classNumber, resolvedStream);
      const currentPeriod =
        nextCurriculum.examPeriods.find((p) => p.status === "current") ??
        nextCurriculum.examPeriods[0];

      persist((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          board,
          classNumber,
          stream: resolvedStream,
          activeSemesterNumber: currentPeriod?.number ?? 1,
          selectedSubjectSlugs: nextCurriculum.subjects.map((s) => s.slug),
        },
      }));
    },
    [persist],
  );

  const setMedium = useCallback(
    (medium: MediumCode) => {
      persist((prev) => ({ ...prev, profile: { ...prev.profile, medium } }));
    },
    [persist],
  );

  const setChapterStatus = useCallback(
    (chapterId: string, status: ProgressStatus) => {
      persist((prev) => ({
        ...prev,
        chapterProgress: { ...prev.chapterProgress, [chapterId]: status },
      }));
    },
    [persist],
  );

  const toggleBookmarkChapter = useCallback(
    (chapterId: string) => {
      persist((prev) => {
        const exists = prev.bookmarkedChapters.includes(chapterId);
        return {
          ...prev,
          bookmarkedChapters: exists
            ? prev.bookmarkedChapters.filter((id) => id !== chapterId)
            : [...prev.bookmarkedChapters, chapterId],
        };
      });
    },
    [persist],
  );

  const toggleSaveQuestion = useCallback(
    (questionId: string) => {
      persist((prev) => {
        const exists = prev.savedQuestions.includes(questionId);
        return {
          ...prev,
          savedQuestions: exists
            ? prev.savedQuestions.filter((id) => id !== questionId)
            : [...prev.savedQuestions, questionId],
        };
      });
    },
    [persist],
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      persist((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId ? { ...t, completed: !t.completed } : t,
        ),
      }));
    },
    [persist],
  );

  const addTask = useCallback(
    (task: Omit<StudyTaskItem, "id" | "completed">) => {
      persist((prev) => ({
        ...prev,
        tasks: [
          { ...task, id: createClientId("task"), completed: false },
          ...prev.tasks,
        ],
      }));
    },
    [persist],
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      persist((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((t) => t.id !== taskId),
      }));
    },
    [persist],
  );

  const addMistake = useCallback(
    (mistake: Omit<MistakeItem, "id" | "createdAt" | "reattempts" | "resolved">) => {
      persist((prev) => ({
        ...prev,
        mistakes: [
          {
            ...mistake,
            id: createClientId("mis"),
            createdAt: new Date().toISOString(),
            reattempts: 0,
            resolved: false,
          },
          ...prev.mistakes,
        ],
      }));
    },
    [persist],
  );

  const toggleMistakeResolved = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        mistakes: prev.mistakes.map((m) =>
          m.id === id ? { ...m, resolved: !m.resolved } : m,
        ),
      }));
    },
    [persist],
  );

  const incrementMistakeReattempt = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        mistakes: prev.mistakes.map((m) =>
          m.id === id ? { ...m, reattempts: m.reattempts + 1 } : m,
        ),
      }));
    },
    [persist],
  );

  const deleteMistake = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        mistakes: prev.mistakes.filter((m) => m.id !== id),
      }));
    },
    [persist],
  );

  const saveGeneratedTest = useCallback(
    (test: GeneratedTest) => {
      persist((prev) => ({
        ...prev,
        generatedTests: [test, ...prev.generatedTests.filter((t) => t.id !== test.id)],
      }));
    },
    [persist],
  );

  const saveAttempt = useCallback(
    (attempt: TestAttemptState) => {
      persist((prev) => ({
        ...prev,
        attempts: { ...prev.attempts, [attempt.testId]: attempt },
      }));
    },
    [persist],
  );

  const resetDemoData = useCallback(() => {
    persist(() => DEFAULT_WORKSPACE);
  }, [persist]);

  return (
    <AcademicContext.Provider
      value={{
        hydrated,
        profile: workspace.profile,
        curriculum,
        chapterProgress: workspace.chapterProgress,
        bookmarkedChapters: workspace.bookmarkedChapters,
        savedQuestions: workspace.savedQuestions,
        tasks: workspace.tasks,
        mistakes: workspace.mistakes,
        generatedTests: workspace.generatedTests,
        attempts: workspace.attempts,
        updateProfile,
        setClassQuick,
        setMedium,
        setChapterStatus,
        toggleBookmarkChapter,
        toggleSaveQuestion,
        toggleTask,
        addTask,
        deleteTask,
        addMistake,
        toggleMistakeResolved,
        incrementMistakeReattempt,
        deleteMistake,
        saveGeneratedTest,
        saveAttempt,
        resetDemoData,
      }}
    >
      {children}
    </AcademicContext.Provider>
  );
}

export function useAcademic() {
  const ctx = useContext(AcademicContext);
  if (!ctx) throw new Error("useAcademic must be used inside AcademicProvider");
  return ctx;
}

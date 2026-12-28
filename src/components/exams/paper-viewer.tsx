"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  NotebookPen,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { BoardBadge, Pill, SampleBadge } from "@/components/ui/badges";
import { SAMPLE_PAPERS, SAMPLE_QUESTIONS } from "@/lib/data/papers";
import { useAcademic } from "@/lib/academic-context";
import { cn } from "@/lib/utils";

export function PaperViewer({ paperId }: { paperId: string }) {
  const { profile, savedQuestions, toggleSaveQuestion, addMistake } = useAcademic();
  const [lang, setLang] = useState<"en" | "bn">(profile.medium);
  const [difficulty, setDifficulty] = useState("ALL");
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [savedMistakeIds, setSavedMistakeIds] = useState<string[]>([]);

  const paper = SAMPLE_PAPERS.find((p) => p.id === paperId);
  if (!paper) {
    return (
      <AppShell title="Paper Not Found">
        <Card className="py-12 text-center">
          <p className="text-sm text-ink-muted">Paper could not be found.</p>
          <Link
            href="/exams"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Exam Centre
          </Link>
        </Card>
      </AppShell>
    );
  }

  const questions = SAMPLE_QUESTIONS.filter(
    (q) =>
      paper.questionIds.includes(q.id) &&
      (difficulty === "ALL" || q.difficulty === difficulty),
  );

  const toggleAnswer = (id: string) => {
    setOpenAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AppShell
      title={paper.title}
      subtitle={`${paper.board} · Class ${paper.classNumber} · ${paper.semesterLabel} · ${paper.totalMarks} Marks`}
      actions={
        <div className="flex items-center gap-1 rounded-xl border border-border-subtle bg-surface-card p-0.5">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-bold",
              lang === "en" ? "bg-blue-600 text-white" : "text-ink-muted",
            )}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("bn")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-bold",
              lang === "bn" ? "bg-blue-600 text-white" : "text-ink-muted",
            )}
          >
            বাংলা
          </button>
        </div>
      }
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/exams"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-secondary hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Exam Centre
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <BoardBadge board={paper.board} />
          <SampleBadge />
          <select
            aria-label="Filter by difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-border-subtle bg-surface-card px-3 py-1.5 text-xs font-semibold"
          >
            <option value="ALL">All Difficulties</option>
            <option value="foundation">Foundation</option>
            <option value="standard">Standard</option>
            <option value="challenge">Challenge</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q) => {
          const isOpen = Boolean(openAnswers[q.id]);
          const isSaved = savedQuestions.includes(q.id);
          const chosen = selectedOptions[q.id];
          const isMcqCorrect = chosen && chosen === q.correctOptionId;
          const addedMistake = savedMistakeIds.includes(q.id);

          return (
            <Card key={q.id} className="space-y-4">
              {/* Metadata header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#101A40] px-2.5 py-1 text-xs font-extrabold text-white dark:bg-blue-600">
                    {q.questionNumber}
                  </span>
                  <Pill tone="blue">{q.marks} {q.marks === 1 ? "Mark" : "Marks"}</Pill>
                  <Pill tone="violet" className="capitalize">{q.type.replace("_", " ")}</Pill>
                  <Pill tone="neutral" className="capitalize">{q.difficulty}</Pill>
                  <span className="text-xs font-semibold text-ink-muted">{q.chapterTitle}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSaveQuestion(q.id)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors",
                      isSaved
                        ? "border-amber-500/40 bg-amber-500/10 text-amber-600"
                        : "border-border-subtle text-ink-muted hover:text-ink-primary",
                    )}
                  >
                    <Bookmark className={cn("h-3.5 w-3.5", isSaved && "fill-current")} />
                    {isSaved ? "Saved" : "Save"}
                  </button>
                </div>
              </div>

              {/* Prompt */}
              <p className="text-base font-bold leading-relaxed text-ink-primary">
                {lang === "bn" ? q.promptBn : q.prompt}
              </p>

              {/* Inline MCQ Attempt */}
              {q.options && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const picked = chosen === opt.id;
                    const reveal = Boolean(chosen);
                    const right = opt.id === q.correctOptionId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setSelectedOptions((prev) => ({ ...prev, [q.id]: opt.id }))
                        }
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-all duration-150",
                          !reveal && "border-border-subtle bg-surface-canvas hover:border-blue-500/50",
                          reveal && right && "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
                          reveal && picked && !right && "border-rose-500 bg-rose-500/10 text-rose-800 dark:text-rose-200",
                          reveal && !picked && !right && "border-border-subtle opacity-60",
                        )}
                      >
                        <span>
                          <strong className="mr-2 uppercase">{opt.id}.</strong>
                          {lang === "bn" && opt.textBn ? opt.textBn : opt.text}
                        </span>
                        {reveal && right && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                        {reveal && picked && !right && <XCircle className="h-4 w-4 text-rose-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {chosen && !isMcqCorrect && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/20 bg-rose-500/8 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-300">
                  <span>Gentle check: that option isn&apos;t correct — inspect the explanation below!</span>
                  <button
                    type="button"
                    disabled={addedMistake}
                    onClick={() => {
                      addMistake({
                        questionId: q.id,
                        subjectName: q.subjectName,
                        chapterTitle: q.chapterTitle,
                        prompt: q.prompt,
                        userNote: `Picked option ${chosen.toUpperCase()} during paper review.`,
                        correctHint: q.modelAnswer,
                        category: "conceptual",
                      });
                      setSavedMistakeIds((prev) => [...prev, q.id]);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 font-bold text-white disabled:opacity-60"
                  >
                    <NotebookPen className="h-3.5 w-3.5" />
                    {addedMistake ? "Saved to Mistakes" : "Save to Mistake Notebook"}
                  </button>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
                <button
                  type="button"
                  onClick={() => toggleAnswer(q.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  {isOpen ? "Hide" : "Reveal"} Model Answer, Explanation & Marking Scheme
                  <ChevronDown
                    className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
                  />
                </button>
                <button
                  type="button"
                  disabled={addedMistake}
                  onClick={() => {
                    addMistake({
                      questionId: q.id,
                      subjectName: q.subjectName,
                      chapterTitle: q.chapterTitle,
                      prompt: q.prompt,
                      userNote: "Flagged from Question Paper Intelligence for revision.",
                      correctHint: q.modelAnswer,
                      category: "forgotten_fact",
                    });
                    setSavedMistakeIds((prev) => [...prev, q.id]);
                  }}
                  className="text-xs font-bold text-ink-muted hover:text-violet-600 disabled:text-emerald-600"
                >
                  {addedMistake ? "✓ Added to Mistake Notebook" : "+ Add to Mistake Notebook"}
                </button>
              </div>

              {/* Animated Answer Drawer */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface-canvas p-4 text-sm">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                          Reviewed Model Answer
                        </p>
                        <p className="mt-1 font-medium text-ink-primary">
                          {lang === "bn" ? q.modelAnswerBn : q.modelAnswer}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                          Explanation
                        </p>
                        <p className="mt-1 text-ink-secondary">
                          {lang === "bn" ? q.explanationBn : q.explanation}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                          Marking Scheme Checkpoints
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-ink-secondary">
                          {q.markingPoints.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-500" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}

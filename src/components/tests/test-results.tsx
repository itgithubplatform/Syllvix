"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, NotebookPen, RotateCcw, XCircle } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Pill } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { SAMPLE_QUESTIONS } from "@/lib/data/papers";

export function TestResultsView({ testId }: { testId: string }) {
  const { generatedTests, attempts, saveAttempt, addMistake } = useAcademic();
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const test = generatedTests.find((t) => t.id === testId);
  const attempt = attempts[testId];

  const questions = useMemo(
    () =>
      test
        ? SAMPLE_QUESTIONS.filter((q) => test.questionIds.includes(q.id))
        : [],
    [test],
  );

  if (!test || !attempt) {
    return (
      <AppShell title="Result Not Available">
        <Card className="py-12 text-center">
          <p className="text-sm text-ink-muted">No completed attempt found for this test ID.</p>
          <Link
            href="/tests/new"
            className="mt-4 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white"
          >
            Build a New Test
          </Link>
        </Card>
      </AppShell>
    );
  }

  const totalScore = questions.reduce((sum, q) => {
    const r = attempt.responses[q.id];
    if (q.type === "mcq") {
      return sum + (r?.selectedOptionId === q.correctOptionId ? q.marks : 0);
    }
    return sum + (r?.selfMarks ?? 0);
  }, 0);

  const pct = test.totalMarks > 0 ? Math.round((totalScore / test.totalMarks) * 100) : 0;

  const setSelfMark = (questionId: string, marks: number) => {
    saveAttempt({
      ...attempt,
      responses: {
        ...attempt.responses,
        [questionId]: {
          ...attempt.responses[questionId],
          selfMarks: marks,
        },
      },
    });
  };

  return (
    <AppShell
      title="Test Result & Mistake Analysis"
      subtitle={`${test.title} · ${test.board} Class ${test.classNumber}`}
    >
      {/* Score Reveal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <Card className="mb-6 flex flex-col items-center justify-between gap-6 bg-brand-gradient p-6 text-white shadow-[0_20px_50px_-20px_rgba(51,92,255,0.5)] sm:flex-row border-0">
          <div>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-cyan-200">
              Attempt Submitted
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
              {totalScore} / {test.totalMarks} Marks
            </h2>
            <p className="mt-1 text-sm text-blue-100">
              MCQs are auto-scored. Adjust self-marks below for written answers using the
              marking scheme checkpoints.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/mistakes"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#101A40]"
              >
                <NotebookPen className="h-3.5 w-3.5" /> Open Mistake Notebook
              </Link>
              <Link
                href="/tests/new"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Build Another Test
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-3">
            <ProgressRing value={pct} size={116} strokeWidth={10} color="#34D399" sublabel="Score" />
          </div>
        </Card>
      </motion.div>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const r = attempt.responses[q.id];
          const isMcq = q.type === "mcq";
          const right = isMcq && r?.selectedOptionId === q.correctOptionId;
          const saved = savedIds.includes(q.id);

          return (
            <Card key={q.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-bold">
                    Q{idx + 1}
                  </span>
                  <Pill tone={isMcq ? (right ? "mint" : "rose") : "violet"}>
                    {isMcq
                      ? right
                        ? `Correct (+${q.marks})`
                        : `Needs Review (0/${q.marks})`
                      : `Self-mark (${r?.selfMarks ?? 0}/${q.marks})`}
                  </Pill>
                </div>

                {(!right || !isMcq) && (
                  <button
                    type="button"
                    disabled={saved}
                    onClick={() => {
                      addMistake({
                        questionId: q.id,
                        subjectName: q.subjectName,
                        chapterTitle: q.chapterTitle,
                        prompt: q.prompt,
                        userNote: isMcq
                          ? `Missed in ${test.title}.`
                          : "Saved after self-evaluating written answer.",
                        correctHint: q.modelAnswer,
                        category: isMcq ? "conceptual" : "incomplete",
                      });
                      setSavedIds((prev) => [...prev, q.id]);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-bold text-violet-700 dark:text-violet-300 disabled:opacity-60"
                  >
                    <NotebookPen className="h-3.5 w-3.5" />
                    {saved ? "Saved to Notebook" : "Save to Mistake Notebook"}
                  </button>
                )}
              </div>

              <p className="text-sm font-bold text-ink-primary">{q.prompt}</p>

              {isMcq ? (
                <p className="flex items-center gap-2 text-xs font-semibold text-ink-secondary">
                  {right ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-500" />
                  )}
                  Your answer: {(r?.selectedOptionId ?? "Skipped").toUpperCase()} · Correct:{" "}
                  {q.correctOptionId?.toUpperCase()} ({q.modelAnswer})
                </p>
              ) : (
                <div className="space-y-2 rounded-xl border border-border-subtle bg-surface-canvas p-3 text-xs">
                  <p className="font-semibold text-ink-muted">Your written response:</p>
                  <p className="text-ink-primary">{r?.writtenAnswer || "No response entered."}</p>
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="font-bold text-ink-secondary">Self-award marks:</span>
                    {Array.from({ length: q.marks + 1 }, (_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelfMark(q.id, i)}
                        className={`rounded-lg border px-2.5 py-1 font-bold ${
                          (r?.selfMarks ?? 0) === i
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-border-subtle bg-surface-card text-ink-secondary"
                        }`}
                      >
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-xl bg-surface-muted/70 p-3 text-xs">
                <p className="font-bold text-emerald-700 dark:text-emerald-300">
                  Model Answer & Explanation
                </p>
                <p className="mt-1 text-ink-primary">{q.modelAnswer}</p>
                <p className="mt-1 text-ink-secondary">{q.explanation}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}

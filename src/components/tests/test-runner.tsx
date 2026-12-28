"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Clock, Flag, Send } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { SAMPLE_QUESTIONS } from "@/lib/data/papers";
import { cn } from "@/lib/utils";
import type { TestAttemptState } from "@/lib/types";

/**
 * Intentionally calm, minimal-motion exam runner.
 * Every selection & written answer autosaves to localStorage immediately so refreshing
 * the browser preserves both responses and the countdown deadline.
 */
export function TestRunnerView({ testId }: { testId: string }) {
  const router = useRouter();
  const { hydrated, generatedTests, attempts, saveAttempt } = useAcademic();

  const test = generatedTests.find((t) => t.id === testId);
  const questions = useMemo(
    () =>
      test
        ? SAMPLE_QUESTIONS.filter((q) => test.questionIds.includes(q.id))
        : SAMPLE_QUESTIONS.slice(0, 4),
    [test],
  );

  const [now, setNow] = useState(Date.now());
  const existing = attempts[testId];

  useEffect(() => {
    if (!hydrated || !test || existing) return;
    const started = new Date();
    const ends = new Date(started.getTime() + test.durationMinutes * 60 * 1000);
    saveAttempt({
      testId,
      startedAt: started.toISOString(),
      endsAt: ends.toISOString(),
      responses: {},
      totalMarks: test.totalMarks,
    });
  }, [hydrated, test, existing, testId, saveAttempt]);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!hydrated) {
    return (
      <AppShell title="Loading Test…">
        <Card className="py-12 text-center text-sm text-ink-muted">Restoring your exam…</Card>
      </AppShell>
    );
  }

  if (!test) {
    return (
      <AppShell title="Test Not Found">
        <Card className="py-12 text-center">
          <p className="text-sm text-ink-secondary">
            This test wasn&apos;t found in local storage. Create a fresh custom test.
          </p>
          <Link
            href="/tests/new"
            className="mt-4 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white"
          >
            Open Test Builder
          </Link>
        </Card>
      </AppShell>
    );
  }

  const responses = existing?.responses ?? {};
  const msLeft = existing
    ? Math.max(0, new Date(existing.endsAt).getTime() - now)
    : test.durationMinutes * 60 * 1000;
  const mins = Math.floor(msLeft / 60000);
  const secs = Math.floor((msLeft % 60000) / 1000);

  const updateResponse = (
    questionId: string,
    patch: Partial<TestAttemptState["responses"][string]>,
  ) => {
    const currentAttempt = existing ?? {
      testId,
      startedAt: new Date().toISOString(),
      endsAt: new Date(Date.now() + test.durationMinutes * 60 * 1000).toISOString(),
      responses: {},
      totalMarks: test.totalMarks,
    };
    saveAttempt({
      ...currentAttempt,
      responses: {
        ...currentAttempt.responses,
        [questionId]: {
          ...currentAttempt.responses[questionId],
          ...patch,
        },
      },
    });
  };

  const handleSubmit = () => {
    // Auto-score MCQs; written answers will use marking-scheme self-evaluation on results page
    let mcqScore = 0;
    for (const q of questions) {
      if (q.type === "mcq" && responses[q.id]?.selectedOptionId === q.correctOptionId) {
        mcqScore += q.marks;
      }
    }
    const base = existing ?? {
      testId,
      startedAt: new Date().toISOString(),
      endsAt: new Date().toISOString(),
      responses,
    };
    saveAttempt({
      ...base,
      submittedAt: new Date().toISOString(),
      scoreAwarded: mcqScore,
      totalMarks: test.totalMarks,
      responses,
    });
    router.push(`/results/${testId}`);
  };

  return (
    <AppShell
      title={test.title}
      subtitle={`${test.board} · Class ${test.classNumber} · Calm Focus Mode (Autosaved)`}
      actions={
        <div
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-extrabold",
            mins < 3
              ? "border-rose-500/40 bg-rose-500/10 text-rose-600"
              : "border-border-subtle bg-surface-card text-ink-primary",
          )}
        >
          <Clock className="h-4 w-4" />
          {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </div>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-500/20 bg-blue-500/8 px-4 py-2.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
        <span>Answers & timer autosave locally — refreshing this tab will not lose your work.</span>
        <span>{Object.keys(responses).length}/{questions.length} touched</span>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const resp = responses[q.id] ?? {};
          return (
            <Card key={q.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-[#101A40] px-2.5 py-1 text-xs font-bold text-white dark:bg-blue-600">
                    Q{idx + 1}
                  </span>
                  <Pill tone="blue">{q.marks} Marks</Pill>
                  <span className="text-xs font-medium text-ink-muted">{q.chapterTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => updateResponse(q.id, { flagged: !resp.flagged })}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold",
                    resp.flagged
                      ? "bg-amber-500/15 text-amber-600"
                      : "text-ink-muted hover:text-ink-primary",
                  )}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {resp.flagged ? "Flagged" : "Flag"}
                </button>
              </div>

              <p className="text-base font-bold text-ink-primary">{q.prompt}</p>

              {q.options ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const selected = resp.selectedOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateResponse(q.id, { selectedOptionId: opt.id })}
                        className={cn(
                          "rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold",
                          selected
                            ? "border-blue-600 bg-blue-500/12 text-blue-700 dark:text-blue-200"
                            : "border-border-subtle bg-surface-canvas text-ink-primary hover:border-blue-500/40",
                        )}
                      >
                        <strong className="mr-2 uppercase">{opt.id}.</strong>
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  rows={4}
                  value={resp.writtenAnswer ?? ""}
                  onChange={(e) => updateResponse(q.id, { writtenAnswer: e.target.value })}
                  placeholder="Write your step-by-step solution here (self-marked against official-style marking points after submit)…"
                  className="w-full rounded-xl border border-border-subtle bg-surface-canvas p-3 text-sm outline-none focus:border-blue-600"
                />
              )}
            </Card>
          );
        })}
      </div>

      <Card className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
          MCQs are auto-scored. Written answers use marking-scheme self-evaluation next.
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-emerald-700"
        >
          <Send className="h-4 w-4" />
          Submit & Review Score
        </button>
      </Card>
    </AppShell>
  );
}

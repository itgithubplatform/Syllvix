"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, ClipboardCheck, Clock, History } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { BoardBadge, Pill } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { SAMPLE_QUESTIONS } from "@/lib/data/papers";
import { cn, createClientId } from "@/lib/utils";
import type { GeneratedTest } from "@/lib/types";

export function TestBuilderView() {
  const router = useRouter();
  const { profile, curriculum, generatedTests, attempts, saveGeneratedTest } = useAcademic();

  const [subjectSlug, setSubjectSlug] = useState(curriculum.subjects[0]?.slug ?? "mathematics");
  const [testLabel, setTestLabel] = useState("Unit Test 2");
  const [targetMarks, setTargetMarks] = useState(30);
  const activeSubject =
    curriculum.subjects.find((s) => s.slug === subjectSlug) ?? curriculum.subjects[0];
  const [selectedChapterSlugs, setSelectedChapterSlugs] = useState<string[]>(
    activeSubject ? activeSubject.chapters.slice(0, 3).map((c) => c.slug) : [],
  );

  const matchingQuestions = useMemo(() => {
    const exact = SAMPLE_QUESTIONS.filter(
      (q) =>
        q.subjectSlug === activeSubject?.slug &&
        q.classNumber === profile.classNumber &&
        (selectedChapterSlugs.length === 0 || selectedChapterSlugs.includes(q.chapterSlug)),
    );
    if (exact.length > 0) return exact;
    // Fallback to class/subject pool so preview always produces a runnable test
    const byClass = SAMPLE_QUESTIONS.filter((q) => q.classNumber === profile.classNumber);
    return byClass.length > 0 ? byClass : SAMPLE_QUESTIONS.slice(0, 4);
  }, [activeSubject, profile.classNumber, selectedChapterSlugs]);

  const handleSubjectChange = (slug: string) => {
    setSubjectSlug(slug);
    const sub = curriculum.subjects.find((s) => s.slug === slug);
    setSelectedChapterSlugs(sub ? sub.chapters.map((c) => c.slug) : []);
  };

  const toggleChapter = (slug: string) => {
    setSelectedChapterSlugs((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug],
    );
  };

  const handleGenerate = () => {
    const testId = createClientId("test");
    const actualMarks = matchingQuestions.reduce((sum, q) => sum + q.marks, 0);
    const test: GeneratedTest = {
      id: testId,
      title: `${activeSubject?.name ?? "Subject"} — ${testLabel}`,
      testLabel,
      board: profile.board,
      classNumber: profile.classNumber,
      subjectSlug: activeSubject?.slug ?? "mathematics",
      subjectName: activeSubject?.name ?? "Mathematics",
      chapterSlugs: selectedChapterSlugs,
      totalMarks: actualMarks || targetMarks,
      durationMinutes: Math.max(10, Math.round((actualMarks || 10) * 1.8)),
      questionIds: matchingQuestions.map((q) => q.id),
      createdAt: new Date().toISOString(),
    };
    saveGeneratedTest(test);
    router.push(`/tests/${testId}`);
  };

  return (
    <AppShell
      title="My School Tests"
      subtitle="Build custom practice exams for unit tests, class tests, and pre-tests"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-5 lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-ink-primary">Custom Test Builder</h2>
            <BoardBadge board={profile.board} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-ink-muted" htmlFor="tb-sub">
                Subject
              </label>
              <select
                id="tb-sub"
                value={activeSubject?.slug}
                onChange={(e) => handleSubjectChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2.5 text-sm font-semibold"
              >
                {curriculum.subjects.map((sub) => (
                  <option key={sub.id} value={sub.slug}>
                    {sub.name} ({sub.nameBn})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-ink-muted" htmlFor="tb-label">
                Test Label
              </label>
              <input
                id="tb-label"
                value={testLabel}
                onChange={(e) => setTestLabel(e.target.value)}
                placeholder="e.g. Unit Test 2 / Pre-Test"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2.5 text-sm font-semibold"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Select Chapters ({selectedChapterSlugs.length} selected)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeSubject?.chapters.map((ch) => {
                const active = selectedChapterSlugs.includes(ch.slug);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChapter(ch.slug)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                      active
                        ? "border-blue-600/40 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                        : "border-border-subtle bg-surface-canvas text-ink-muted",
                    )}
                  >
                    <CheckCircle2
                      className={cn("h-3.5 w-3.5", active ? "text-blue-600" : "opacity-40")}
                    />
                    {ch.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Target Marks Preference (Sample pool adjusts automatically)
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              {[15, 20, 30, 40, 50].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTargetMarks(m)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-sm font-bold transition-colors",
                    targetMarks === m
                      ? "border-transparent bg-[#101A40] text-white dark:bg-blue-600"
                      : "border-border-subtle bg-surface-canvas text-ink-secondary",
                  )}
                >
                  {m} Marks
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface-canvas p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-ink-muted">Generated Preview Summary</p>
                <p className="mt-0.5 text-sm font-extrabold text-ink-primary">
                  {matchingQuestions.length} verified sample questions ·{" "}
                  {matchingQuestions.reduce((s, q) => s + q.marks, 0)} marks available
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Calm low-animation timer · Autosaves every answer so refresh never loses work
                </p>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                <ClipboardCheck className="h-4 w-4" />
                Start Practice Exam
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Card>

        {/* Recent Tests */}
        <Card className="lg:col-span-4 h-fit">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-blue-600" />
            <h3 className="text-base font-extrabold text-ink-primary">Recent Practice Tests</h3>
          </div>

          {generatedTests.length === 0 ? (
            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              Tests you generate appear here. Attempts survive page reloads automatically.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {generatedTests.slice(0, 5).map((t) => {
                const attempt = attempts[t.id];
                const done = Boolean(attempt?.submittedAt);
                return (
                  <li key={t.id}>
                    <Link
                      href={done ? `/results/${t.id}` : `/tests/${t.id}`}
                      className="block rounded-xl border border-border-subtle bg-surface-canvas p-3 transition-colors hover:border-blue-500/40"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold text-ink-primary">
                          {t.title}
                        </span>
                        <Pill tone={done ? "mint" : "amber"}>
                          {done ? "Result" : "Resume"}
                        </Pill>
                      </div>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Clock className="h-3 w-3" /> {t.durationMinutes} min · {t.totalMarks} marks
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </AppShell>
  );
}

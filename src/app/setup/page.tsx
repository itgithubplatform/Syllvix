"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { BoardBadge, SampleBadge } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { SAMPLE_SESSIONS, SAMPLE_STREAMS, getCurriculumFor } from "@/lib/data/curricula";
import { cn } from "@/lib/utils";
import type { ClassNumber, MediumCode, StreamCode } from "@/lib/types";

function SetupFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile, updateProfile } = useAcademic();

  const initialClassParam = Number(searchParams.get("class"));
  const resolvedInitialClass: ClassNumber =
    initialClassParam === 10 || initialClassParam === 11 || initialClassParam === 12
      ? initialClassParam
      : profile.classNumber;

  const [classNumber, setClassNumber] = useState<ClassNumber>(resolvedInitialClass);
  const [stream, setStream] = useState<StreamCode>(
    resolvedInitialClass === 10
      ? "general"
      : profile.stream === "general"
        ? "science"
        : profile.stream,
  );
  const [session, setSession] = useState(profile.session);
  const [medium, setMedium] = useState<MediumCode>(profile.medium);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const board = classNumber === 10 ? "WBBSE" : "WBCHSE";
  const curriculum = getCurriculumFor(classNumber, classNumber === 10 ? "general" : stream);

  useEffect(() => {
    setSelectedSubjects(curriculum.subjects.map((s) => s.slug));
  }, [curriculum]);

  const toggleSubject = (slug: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const handleClassChange = (nextClass: ClassNumber) => {
    setClassNumber(nextClass);
    if (nextClass === 10) {
      setStream("general");
    } else if (stream === "general") {
      setStream("science");
    }
  };

  const handleFinish = () => {
    const activePeriod =
      curriculum.examPeriods.find((p) => p.status === "current") ??
      curriculum.examPeriods[0];

    updateProfile({
      isConfigured: true,
      board,
      classNumber,
      session,
      medium,
      stream: classNumber === 10 ? "general" : stream,
      selectedSubjectSlugs:
        selectedSubjects.length > 0
          ? selectedSubjects
          : curriculum.subjects.map((s) => s.slug),
      activeSemesterNumber: activePeriod?.number ?? 1,
    });

    router.push("/dashboard");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-700 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Instant Local Setup · No Login Needed
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
            Build your academic workspace
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Your board, class, session, medium, and subjects drive every page across the platform.
            Saved locally in your browser until authentication is integrated later.
          </p>
        </div>
        <SampleBadge />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-6 rounded-3xl border border-border-subtle bg-surface-card p-6 shadow-sm sm:p-8"
      >
        {/* Step 1: Class */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            1. Select Class & Board
          </label>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {([10, 11, 12] as const).map((cls) => {
              const clsBoard = cls === 10 ? "WBBSE" : "WBCHSE";
              const subtitle =
                cls === 10
                  ? "Madhyamik (Annual)"
                  : cls === 11
                    ? "Semesters I & II"
                    : "Semesters III & IV (HS)";
              const selected = classNumber === cls;

              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => handleClassChange(cls)}
                  className={cn(
                    "flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-150",
                    selected
                      ? "border-blue-600 bg-blue-500/8 ring-2 ring-blue-600/20"
                      : "border-border-subtle bg-surface-canvas hover:border-blue-500/40",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-lg font-extrabold text-ink-primary">Class {cls}</span>
                    <BoardBadge board={clsBoard} />
                  </div>
                  <span className="mt-1 text-xs font-medium text-ink-muted">{subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Stream (Class 11 & 12 only) */}
        {classNumber !== 10 && (
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              2. Select Stream (WBCHSE)
            </label>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {SAMPLE_STREAMS.map((st) => {
                const selected = stream === st.code;
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => setStream(st.code)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition-all",
                      selected
                        ? "border-violet-600 bg-violet-500/8 ring-2 ring-violet-600/20"
                        : "border-border-subtle bg-surface-canvas hover:border-violet-500/40",
                    )}
                  >
                    <p className="text-sm font-extrabold text-ink-primary">
                      {st.label}{" "}
                      <span className="font-semibold text-ink-muted">({st.labelBn})</span>
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{st.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Session & Medium */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              {classNumber === 10 ? "2." : "3."} Academic Session
            </label>
            <div className="mt-3 flex gap-2">
              {SAMPLE_SESSIONS.map((s) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setSession(s.code)}
                  className={cn(
                    "flex-1 rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors",
                    session === s.code
                      ? "border-blue-600 bg-[#101A40] text-white dark:bg-blue-600"
                      : "border-border-subtle bg-surface-canvas text-ink-secondary hover:text-ink-primary",
                  )}
                >
                  {s.code}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              {classNumber === 10 ? "3." : "4."} Preferred Medium
            </label>
            <div className="mt-3 flex gap-2">
              {(
                [
                  { code: "en", label: "English" },
                  { code: "bn", label: "বাংলা (Bengali)" },
                ] as const
              ).map((m) => (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => setMedium(m.code)}
                  className={cn(
                    "flex-1 rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors",
                    medium === m.code
                      ? "border-blue-600 bg-[#101A40] text-white dark:bg-blue-600"
                      : "border-border-subtle bg-surface-canvas text-ink-secondary hover:text-ink-primary",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 4: Subjects */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            {classNumber === 10 ? "4." : "5."} Active Subjects ({selectedSubjects.length} selected)
          </label>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {curriculum.subjects.map((sub) => {
              const active = selectedSubjects.includes(sub.slug);
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => toggleSubject(sub.slug)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all",
                    active
                      ? "border-blue-600/40 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                      : "border-border-subtle bg-surface-canvas text-ink-muted hover:text-ink-primary",
                  )}
                >
                  <CheckCircle2
                    className={cn("h-4 w-4", active ? "text-blue-600" : "text-ink-muted/50")}
                  />
                  <span>{medium === "bn" ? sub.nameBn : sub.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editable Pattern Note */}
        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
          {curriculum.examPatternNote}
        </div>

        {/* Submit */}
        <div className="flex flex-col-reverse gap-3 border-t border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            You can switch class, board, stream, or medium anytime from the sidebar.
          </p>
          <button
            type="button"
            onClick={handleFinish}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Launch My Academic Universe
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function SetupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 bg-academic-grid">
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-ink-muted">
              Loading setup workspace…
            </div>
          }
        >
          <SetupFormInner />
        </Suspense>
      </main>
      <PublicFooter />
    </div>
  );
}

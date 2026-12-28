"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FlaskConical,
  Layers,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { BoardBadge, Pill } from "@/components/ui/badges";
import { ProgressRing } from "@/components/ui/progress-ring";
import { MOTION_EASE } from "@/components/ui/motion-primitives";
import { useAcademic } from "@/lib/academic-context";
import { cn } from "@/lib/utils";

export function SemesterNavigatorView({ initialNumber }: { initialNumber?: number }) {
  const { profile, curriculum, chapterProgress, setClassQuick } = useAcademic();
  const periods = curriculum.examPeriods;

  const defaultPeriodNumber =
    initialNumber && periods.some((p) => p.number === initialNumber)
      ? initialNumber
      : (periods.find((p) => p.status === "current")?.number ?? periods[0]?.number ?? 1);

  const [selectedNumber, setSelectedNumber] = useState<number>(defaultPeriodNumber);
  const activePeriod = periods.find((p) => p.number === selectedNumber) ?? periods[0];

  const periodChapters = useMemo(() => {
    if (!activePeriod) return [];
    return curriculum.subjects.flatMap((sub) =>
      sub.chapters
        .filter((ch) => ch.examPeriodNumber === activePeriod.number)
        .map((ch) => ({ ...ch, subjectName: sub.name, subjectNameBn: sub.nameBn, color: sub.color })),
    );
  }, [curriculum.subjects, activePeriod]);

  const progressPct = useMemo(() => {
    if (periodChapters.length === 0) return 0;
    const done = periodChapters.filter((ch) => {
      const s = chapterProgress[ch.id];
      return s === "mastered" || s === "revised";
    }).length;
    return Math.round((done / periodChapters.length) * 100);
  }, [periodChapters, chapterProgress]);

  return (
    <AppShell
      title={curriculum.usesSemesters ? "Semester Navigator" : "Evaluation Journey"}
      subtitle={`${profile.board} · Class ${profile.classNumber} · ${curriculum.streamLabel} · Session ${profile.session}`}
    >
      {/* Helpful notice for Class 10 students */}
      {!curriculum.usesSemesters && (
        <Card className="mb-6 border-blue-500/25 bg-blue-500/8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-extrabold text-ink-primary">
                Class 10 (WBBSE) follows an annual Madhyamik structure
              </p>
              <p className="text-xs text-ink-secondary">
                Below are your 3 summative evaluation milestones. To explore the WBCHSE Semester
                Navigator, switch to Class 11 or 12.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setClassQuick(11, "science")}
              className="shrink-0 rounded-xl bg-[#101A40] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
            >
              Preview Class 11 Semesters
            </button>
          </div>
        </Card>
      )}

      {/* Editable Policy Pattern Notice */}
      <div className="mb-6 rounded-2xl border border-amber-500/25 bg-amber-500/8 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
        {curriculum.examPatternNote}
      </div>

      {/* Horizontal Semester / Period Switcher */}
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {periods.map((period) => {
          const isSelected = period.number === activePeriod?.number;
          return (
            <button
              key={period.id}
              type="button"
              onClick={() => setSelectedNumber(period.number)}
              className={cn(
                "relative rounded-2xl border p-4 text-left transition-all duration-200",
                isSelected
                  ? "border-blue-600 bg-surface-card shadow-md ring-2 ring-blue-600/20"
                  : "border-border-subtle bg-surface-card hover:border-blue-500/40",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-muted">
                  <Layers className="h-3.5 w-3.5" />
                  {period.targetWindowLabel}
                </span>
                <Pill
                  tone={
                    period.status === "completed"
                      ? "mint"
                      : period.status === "current"
                        ? "blue"
                        : "neutral"
                  }
                >
                  {period.status === "completed"
                    ? "Completed"
                    : period.status === "current"
                      ? "Current Focus"
                      : "Upcoming"}
                </Pill>
              </div>
              <h2 className="mt-2.5 text-lg font-extrabold text-ink-primary">
                {profile.medium === "bn" ? period.nameBn : period.name}
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                {period.totalMarks} marks · {period.durationMinutes} min (sample pattern)
              </p>
            </button>
          );
        })}
      </div>

      {/* Animated Horizontal Detail Panel */}
      <AnimatePresence mode="wait">
        {activePeriod && (
          <motion.div
            key={activePeriod.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="space-y-6"
          >
            <Card className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <BoardBadge board={profile.board} />
                  <span className="text-xs font-semibold text-ink-muted">
                    {activePeriod.patternNote}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold text-ink-primary">
                  {activePeriod.name}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  {periodChapters.length} sample chapters linked to this evaluation period.
                </p>
              </div>
              <ProgressRing
                value={progressPct}
                size={96}
                strokeWidth={8}
                color="#7C3AED"
                sublabel="Progress"
              />
            </Card>

            {/* 8 Semester Pillars */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Syllabus & Chapters", href: "/library", icon: BookOpen, count: `${periodChapters.length} Units` },
                { label: "Semester Papers", href: "/exams", icon: FileSearch, count: "Explore Sets" },
                { label: "Class & Unit Tests", href: "/tests/new", icon: ClipboardCheck, count: "Custom Builder" },
                { label: "Practicals & Projects", href: "/library", icon: FlaskConical, count: curriculum.usesSemesters ? "Lab Checklists" : "Internal Prep" },
              ].map((tile) => {
                const Icon = tile.icon;
                return (
                  <Link key={tile.label} href={tile.href}>
                    <Card interactive className="flex items-center gap-3 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-ink-primary">{tile.label}</p>
                        <p className="text-xs text-ink-muted">{tile.count}</p>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>

            {/* Chapter list */}
            <Card>
              <h4 className="text-base font-extrabold text-ink-primary">
                Chapters in {activePeriod.name}
              </h4>
              <div className="mt-4 space-y-2.5">
                {periodChapters.map((ch) => {
                  const status = chapterProgress[ch.id] ?? "not_started";
                  const isDone = status === "mastered" || status === "revised";
                  return (
                    <Link
                      key={ch.id}
                      href={`/library/${ch.subjectSlug}/${ch.slug}`}
                      className="flex flex-col gap-2 rounded-xl border border-border-subtle bg-surface-canvas p-4 transition-all hover:border-blue-500/40 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className={cn(
                            "mt-0.5 h-5 w-5 shrink-0",
                            isDone ? "text-emerald-500" : "text-ink-muted/40",
                          )}
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: ch.color }}
                            />
                            <span className="text-xs font-bold text-ink-muted">
                              {profile.medium === "bn" ? ch.subjectNameBn : ch.subjectName}
                            </span>
                            <span className="text-xs text-ink-muted">
                              · {ch.weightageMarks} marks weightage (sample)
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm font-extrabold text-ink-primary">
                            {profile.medium === "bn" ? ch.titleBn : ch.title}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-secondary">
                            {profile.medium === "bn" ? ch.summaryBn : ch.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                        <Pill
                          tone={
                            status === "mastered"
                              ? "mint"
                              : status === "revised"
                                ? "cyan"
                                : status === "in_progress"
                                  ? "amber"
                                  : "neutral"
                          }
                        >
                          {status.replace("_", " ")}
                        </Pill>
                        <ArrowRight className="h-4 w-4 text-ink-muted" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

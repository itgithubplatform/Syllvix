"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  FileSearch,
  Layers,
  NotebookPen,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { AppShell } from "@/components/layout/app-shell";
import { Card, Skeleton } from "@/components/ui/card";
import { BoardBadge, Pill } from "@/components/ui/badges";
import { ProgressRing } from "@/components/ui/progress-ring";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion-primitives";
import { CountUp } from "@/components/reactbits/count-up";
import { useAcademic } from "@/lib/academic-context";
import { WEEKLY_ACTIVITY_SAMPLE } from "@/lib/data/calendar";
import { cn } from "@/lib/utils";

export function AcademicUniverseView() {
  const {
    hydrated,
    profile,
    curriculum,
    chapterProgress,
    tasks,
    toggleTask,
    mistakes,
    generatedTests,
    attempts,
  } = useAcademic();

  const activeSubjects = useMemo(() => {
    const filtered = curriculum.subjects.filter((s) =>
      profile.selectedSubjectSlugs.includes(s.slug),
    );
    return filtered.length > 0 ? filtered : curriculum.subjects;
  }, [curriculum.subjects, profile.selectedSubjectSlugs]);

  const stats = useMemo(() => {
    const allChapters = activeSubjects.flatMap((s) => s.chapters);
    const total = allChapters.length || 1;
    const completed = allChapters.filter((ch) => {
      const st = chapterProgress[ch.id];
      return st === "mastered" || st === "revised";
    }).length;
    const inProgress = allChapters.filter(
      (ch) => chapterProgress[ch.id] === "in_progress",
    ).length;

    const subjectRows = activeSubjects.map((sub) => {
      const t = sub.chapters.length || 1;
      const done = sub.chapters.filter((ch) => {
        const st = chapterProgress[ch.id];
        return st === "mastered" || st === "revised";
      }).length;
      return {
        ...sub,
        pct: Math.round((done / t) * 100),
        done,
        total: sub.chapters.length,
      };
    });

    const weakAreas = allChapters
      .filter((ch) => {
        const st = chapterProgress[ch.id];
        return !st || st === "not_started" || st === "in_progress";
      })
      .slice(0, 3);

    return {
      syllabusPct: Math.round((completed / total) * 100),
      completed,
      inProgress,
      total: allChapters.length,
      subjectRows,
      weakAreas,
    };
  }, [activeSubjects, chapterProgress]);

  const activePeriod =
    curriculum.examPeriods.find((p) => p.status === "current") ??
    curriculum.examPeriods[0];

  const openMistakes = mistakes.filter((m) => !m.resolved).length;
  const completedAttempts = Object.values(attempts).filter((a) => a.submittedAt).length;
  const todaysTasks = tasks.slice(0, 4);

  if (!hydrated) {
    return (
      <AppShell title="My Academic Universe" subtitle="Loading your workspace…">
        <div className="grid gap-5 md:grid-cols-3">
          <Skeleton className="h-36 md:col-span-2" />
          <Skeleton className="h-36" />
          <Skeleton className="h-64 md:col-span-2" />
          <Skeleton className="h-64" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="My Academic Universe"
      subtitle={`${profile.board} · Class ${profile.classNumber} · ${curriculum.streamLabel} · Session ${profile.session}`}
      actions={
        <Link
          href="/tests/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-3.5 py-2 text-xs font-bold text-white shadow-[0_4px_14px_-4px_rgba(51,92,255,0.6)] transition-all hover:bg-brand-hover sm:text-sm"
        >
          <ClipboardCheck className="h-4 w-4" />
          <span className="hidden sm:inline">Build School Test</span>
        </Link>
      }
    >
      <StaggerGroup className="space-y-6">
        {/* Top Hero Strip */}
        <StaggerItem>
          <div className="grid gap-5 lg:grid-cols-12">
            <Card className="relative overflow-hidden bg-brand-gradient text-white border-0 lg:col-span-8 p-6 shadow-[0_20px_48px_-22px_rgba(51,92,255,0.5)]">
              <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <BoardBadge
                      board={profile.board}
                      className="bg-white/15 text-white border-white/20"
                    />
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                      {activePeriod?.name ?? "Active Period"}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Ready for today&apos;s study session?
                  </h2>
                  <p className="mt-1.5 max-w-lg text-sm text-blue-100">
                    {curriculum.usesSemesters
                      ? `Track your ${activePeriod?.name} progress, chapter notes, and practical readiness in one place.`
                      : `Focus on upcoming Madhyamik chapters, school summative tests, and targeted revision.`}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {curriculum.usesSemesters && (
                      <Link
                        href="/semester"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#101A40] transition-transform hover:-translate-y-0.5"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Open Semester Hub
                      </Link>
                    )}
                    <Link
                      href="/library"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Study Library
                    </Link>
                  </div>
                </div>

                <div className="shrink-0 rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
                  <ProgressRing
                    value={stats.syllabusPct}
                    size={104}
                    strokeWidth={9}
                    color="#34D399"
                    sublabel="Syllabus"
                  />
                </div>
              </div>
            </Card>

            {/* Upcoming Exam Card */}
            <Card className="flex flex-col justify-between lg:col-span-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Upcoming Evaluation
                  </span>
                  <Pill tone="amber">Editable Window</Pill>
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-ink-primary">
                  {activePeriod?.name}
                </h3>
                <p className="text-xs font-medium text-ink-muted">
                  {activePeriod?.targetWindowLabel} · {activePeriod?.totalMarks} Marks (Sample)
                </p>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-surface-muted p-3 text-center">
                <div>
                  <p className="text-lg font-extrabold text-ink-primary">
                    <CountUp to={stats.completed} />
                  </p>
                  <p className="text-[10px] font-semibold text-ink-muted">Revised</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-brand">
                    <CountUp to={openMistakes} />
                  </p>
                  <p className="text-[10px] font-semibold text-ink-muted">Mistakes</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-emerald-600">
                    <CountUp to={completedAttempts + generatedTests.length} />
                  </p>
                  <p className="text-[10px] font-semibold text-ink-muted">Tests</p>
                </div>
              </div>
            </Card>
          </div>
        </StaggerItem>

        {/* Main 2-column grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Today's Study */}
          <StaggerItem className="lg:col-span-7">
            <Card className="h-full">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-ink-primary">Today&apos;s Study Plan</h3>
                  <p className="text-xs text-ink-muted">Check off tasks as you finish them</p>
                </div>
                <Link
                  href="/calendar"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Full Calendar
                </Link>
              </div>

              <ul className="mt-4 space-y-2.5">
                {todaysTasks.map((task) => (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all duration-150",
                        task.completed
                          ? "border-emerald-500/20 bg-emerald-500/5"
                          : "border-border-subtle bg-surface-canvas hover:border-blue-500/35",
                      )}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="h-5 w-5 shrink-0 text-ink-muted" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            "truncate text-sm font-semibold",
                            task.completed
                              ? "text-ink-muted line-through"
                              : "text-ink-primary",
                          )}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {task.subjectName} · {task.day}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface-muted px-2 py-0.5 text-[11px] font-semibold text-ink-secondary">
                        <Clock className="h-3 w-3" />
                        {task.durationMinutes}m
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          </StaggerItem>

          {/* Weak Areas */}
          <StaggerItem className="lg:col-span-5">
            <Card className="h-full">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-ink-primary">Weak Areas to Revisit</h3>
                  <p className="text-xs text-ink-muted">Unfinished or in-progress chapters</p>
                </div>
                <AlertCircle className="h-4 w-4 text-amber-500" />
              </div>

              <div className="mt-4 space-y-2.5">
                {stats.weakAreas.length > 0 ? (
                  stats.weakAreas.map((ch) => (
                    <Link
                      key={ch.id}
                      href={`/library/${ch.subjectSlug}/${ch.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-canvas p-3 transition-all hover:border-amber-500/40"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink-primary">
                          {profile.medium === "bn" ? ch.titleBn : ch.title}
                        </p>
                        <p className="text-xs text-ink-muted capitalize">
                          {ch.subjectSlug.replace("-", " ")} · {ch.estimatedMinutes} min
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-amber-500" />
                    </Link>
                  ))
                ) : (
                  <p className="rounded-xl bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    All active chapters are marked revised or mastered!
                  </p>
                )}
              </div>

              <Link
                href="/mistakes"
                className="mt-4 flex items-center justify-between rounded-xl border border-violet-500/20 bg-violet-500/8 px-3.5 py-2.5 text-xs font-bold text-violet-700 transition-colors hover:bg-violet-500/15 dark:text-violet-300"
              >
                <span className="inline-flex items-center gap-2">
                  <NotebookPen className="h-4 w-4" />
                  {openMistakes} open items in Mistake Notebook
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Card>
          </StaggerItem>

          {/* My Syllabus Progress */}
          <StaggerItem className="lg:col-span-6">
            <Card className="h-full">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-ink-primary">My Syllabus Progress</h3>
                <span className="text-xs font-bold text-ink-muted">
                  {stats.completed}/{stats.total} chapters
                </span>
              </div>
              <div className="mt-4 space-y-4">
                {stats.subjectRows.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/library`}
                    className="block rounded-xl p-1 transition-colors hover:bg-surface-muted/60"
                  >
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-bold text-ink-primary">
                        {profile.medium === "bn" ? sub.nameBn : sub.name}
                      </span>
                      <span className="text-xs font-semibold text-ink-muted">
                        {sub.done}/{sub.total} · {sub.pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${sub.pct}%`, backgroundColor: sub.color }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          </StaggerItem>

          {/* Practice Activity Chart */}
          <StaggerItem className="lg:col-span-6">
            <Card className="h-full">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-ink-primary">Weekly Practice Activity</h3>
                  <p className="text-xs text-ink-muted">Illustrative sample minutes studied</p>
                </div>
                <Link
                  href="/progress"
                  className="text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Analytics →
                </Link>
              </div>
              <div className="mt-4 h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={WEEKLY_ACTIVITY_SAMPLE} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--bg-card)",
                        borderColor: "var(--border-subtle)",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="minutes" fill="#335CFF" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </StaggerItem>
        </div>

        {/* Quick Access Tiles */}
        <StaggerItem>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/exams", title: "Question Papers", sub: "Filter & inspect marking points", icon: FileSearch, color: "text-blue-600 bg-blue-500/10" },
              { href: "/tests/new", title: "School Test Builder", sub: "Custom marks & chapters", icon: ClipboardCheck, color: "text-violet-600 bg-violet-500/10" },
              { href: "/mistakes", title: "Mistake Notebook", sub: "Revise 6 mistake categories", icon: NotebookPen, color: "text-amber-600 bg-amber-500/10" },
              { href: "/tutor", title: "AI Study Tutor", sub: "Grounded EN / বাংলা help", icon: Sparkles, color: "text-cyan-600 bg-cyan-500/10" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <Card interactive className="flex items-center gap-3 p-4">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink-primary">{item.title}</p>
                      <p className="truncate text-xs text-ink-muted">{item.sub}</p>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </StaggerItem>
      </StaggerGroup>
    </AppShell>
  );
}

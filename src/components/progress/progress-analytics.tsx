"use client";

import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { SampleBadge } from "@/components/ui/badges";
import { CountUp } from "@/components/reactbits/count-up";
import { useAcademic } from "@/lib/academic-context";
import { SCORE_TREND_SAMPLE, WEEKLY_ACTIVITY_SAMPLE } from "@/lib/data/calendar";
import { MISTAKE_CATEGORY_META } from "@/lib/utils";
import type { MistakeCategory } from "@/lib/types";

export function ProgressAnalyticsView() {
  const { profile, curriculum, chapterProgress, mistakes, attempts } = useAcademic();

  const summary = useMemo(() => {
    const allChapters = curriculum.subjects.flatMap((s) => s.chapters);
    const done = allChapters.filter((ch) => {
      const s = chapterProgress[ch.id];
      return s === "mastered" || s === "revised";
    }).length;
    const pct = allChapters.length ? Math.round((done / allChapters.length) * 100) : 0;

    const bySubject = curriculum.subjects.map((sub) => {
      const d = sub.chapters.filter((ch) => {
        const s = chapterProgress[ch.id];
        return s === "mastered" || s === "revised";
      }).length;
      return {
        name: sub.name.slice(0, 12),
        pct: sub.chapters.length ? Math.round((d / sub.chapters.length) * 100) : 0,
      };
    });

    const mistakeBreakdown = (Object.keys(MISTAKE_CATEGORY_META) as MistakeCategory[]).map(
      (cat) => ({
        category: MISTAKE_CATEGORY_META[cat].label,
        count: mistakes.filter((m) => m.category === cat).length,
        color: MISTAKE_CATEGORY_META[cat].color,
      }),
    );

    return { done, total: allChapters.length, pct, bySubject, mistakeBreakdown };
  }, [curriculum.subjects, chapterProgress, mistakes]);

  const submittedCount = Object.values(attempts).filter((a) => a.submittedAt).length;

  return (
    <AppShell
      title="Progress & Analytics"
      subtitle={`${profile.board} · Class ${profile.classNumber} · Readiness overview`}
    >
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-ink-muted">Overall Syllabus</p>
            <p className="mt-1 text-2xl font-extrabold text-ink-primary">
              {summary.done}/{summary.total}
            </p>
            <p className="text-xs text-ink-muted">chapters revised</p>
          </div>
          <ProgressRing value={summary.pct} size={74} strokeWidth={7} color="#335CFF" />
        </Card>

        <Card>
          <p className="text-xs font-bold text-ink-muted">Completed Tests</p>
          <p className="mt-1 text-3xl font-extrabold text-ink-primary">
            <CountUp to={submittedCount} />
          </p>
          <p className="mt-1 text-xs text-emerald-600 font-semibold">+ live autosaved results</p>
        </Card>

        <Card>
          <p className="text-xs font-bold text-ink-muted">Mistakes Logged</p>
          <p className="mt-1 text-3xl font-extrabold text-brand-violet">
            <CountUp to={mistakes.length} />
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {mistakes.filter((m) => m.resolved).length} resolved / mastered
          </p>
        </Card>

        <Card>
          <p className="text-xs font-bold text-ink-muted">Study Time (7d)</p>
          <p className="mt-1 text-3xl font-extrabold text-cyan-600">575m</p>
          <div className="mt-1">
            <SampleBadge label="Sample Trend" />
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-extrabold text-ink-primary">Test Score Progression (%)</h2>
          <p className="text-xs text-ink-muted">Illustrative sample trend over recent evaluations</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SCORE_TREND_SAMPLE} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#335CFF" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#335CFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                <XAxis dataKey="label" tick={{ fill: "var(--ink-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: "var(--ink-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--bg-card)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "12px",
                  }}
                />
                <Area type="monotone" dataKey="score" stroke="#335CFF" strokeWidth={2.5} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-extrabold text-ink-primary">Weekly Study Minutes</h2>
          <p className="text-xs text-ink-muted">Illustrative sample study activity</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_ACTIVITY_SAMPLE} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                <XAxis dataKey="day" tick={{ fill: "var(--ink-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--ink-muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--bg-card)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="minutes" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-base font-extrabold text-ink-primary">Mistake Pattern Breakdown</h2>
          <p className="text-xs text-ink-muted">Live counts from your Mistake Notebook</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {summary.mistakeBreakdown.map((item) => (
              <div
                key={item.category}
                className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface-canvas px-4 py-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-semibold text-ink-primary">{item.category}</span>
                </div>
                <span className="text-sm font-extrabold text-ink-primary">{item.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

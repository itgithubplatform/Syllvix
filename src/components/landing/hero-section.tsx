"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ProgressRing } from "@/components/ui/progress-ring";
import { BoardBadge, SampleBadge } from "@/components/ui/badges";
import { buttonVariants } from "@/components/ui/button";
import { MOTION_EASE } from "@/components/ui/motion-primitives";
import { BlurText } from "@/components/reactbits/blur-text";
import { ShinyText } from "@/components/reactbits/shiny-text";
import { SpotlightCard } from "@/components/reactbits/spotlight-card";
import { Magnet } from "@/components/reactbits/magnet-button";
import { AuroraBackground, GridMaskBackground } from "@/components/reactbits/background-effects";
import { cn } from "@/lib/utils";

const PREVIEW_STATES = {
  10: {
    board: "WBBSE" as const,
    heading: "Class 10 · Madhyamik",
    subheading: "Annual evaluation · English / বাংলা",
    ringValue: 64,
    ringSub: "Syllabus",
    ringColor: "#335CFF",
    badge: "2nd Summative Active",
    focus: "Quadratic Equations · Sridhar Acharya",
    nextTest: "Maths Unit Test · 30 Marks",
    mistakes: 3,
    subjects: [
      { name: "Mathematics", pct: 72, color: "#335CFF" },
      { name: "Physical Science", pct: 58, color: "#7C3AED" },
      { name: "Life Science", pct: 66, color: "#10B981" },
    ],
  },
  11: {
    board: "WBCHSE" as const,
    heading: "Class 11 · Science",
    subheading: "Semester II · Session 2026–27",
    ringValue: 48,
    ringSub: "Sem II",
    ringColor: "#7C3AED",
    badge: "Semester I Complete",
    focus: "Thermodynamics · Carnot Cycle",
    nextTest: "Physics Practical Viva Prep",
    mistakes: 2,
    subjects: [
      { name: "Physics", pct: 56, color: "#335CFF" },
      { name: "Chemistry", pct: 44, color: "#7C3AED" },
      { name: "Mathematics", pct: 46, color: "#06B6D4" },
    ],
  },
  12: {
    board: "WBCHSE" as const,
    heading: "Class 12 · HS Final",
    subheading: "Semester IV · Science Stream",
    ringValue: 78,
    ringSub: "HS Ready",
    ringColor: "#10B981",
    badge: "Semester III Complete",
    focus: "Wave Optics · YDSE Fringe Width",
    nextTest: "HS Model Readiness Paper",
    mistakes: 1,
    subjects: [
      { name: "Physics", pct: 81, color: "#335CFF" },
      { name: "Mathematics", pct: 74, color: "#7C3AED" },
      { name: "Chemistry", pct: 79, color: "#10B981" },
    ],
  },
};

export function HeroSection() {
  const [previewClass, setPreviewClass] = useState<10 | 11 | 12>(11);
  const current = PREVIEW_STATES[previewClass];

  return (
    <section className="relative overflow-hidden bg-surface-canvas">
      {/* Open-source–style drifting Aurora orbs + radial masked architectural grid */}
      <AuroraBackground />
      <GridMaskBackground />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className="lg:col-span-6"
        >
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-3.5 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              <ShinyText>{siteConfig.positioning}</ShinyText>
            </span>
            <SampleBadge label="No Login Required" />
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-ink-primary sm:text-5xl lg:text-[54px]">
            <BlurText text="One academic home." />
            <br />
            <span className="text-brand-gradient">
              Every exam. Every semester.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            <strong>Syllvix</strong> is built for{" "}
            <strong>Classes 10, 11, and 12</strong> in West Bengal — connecting
            separate WBBSE Madhyamik and WBCHSE semester journeys, school tests,
            question paper intelligence, and a personal mistake notebook in one
            calm workspace.
          </p>

          <p className="mt-2.5 text-sm font-semibold text-ink-muted">
            মাধ্যমিক, একাদশ ও দ্বাদশ শ্রেণির সমস্ত পড়াশোনা, পরীক্ষা ও রিভিশন — এক জায়গায়।
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnet strength={0.14}>
              <Link
                href="/setup"
                className={cn(buttonVariants({ variant: "default", size: "lg" }))}
              >
                Personalise My Workspace
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnet>
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Explore Live Dashboard
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Separate WBBSE & WBCHSE curricula
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              English & বাংলা ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              SQLite + Drizzle ORM
            </span>
          </div>
        </motion.div>

        {/* Right Interactive Workspace Preview inside SpotlightCard */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.58, delay: 0.12, ease: MOTION_EASE }}
          className="relative lg:col-span-6"
        >
          {/* Floating subtle depth pill — desktop accent */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-3 -top-4 z-20 hidden rounded-full border border-emerald-500/30 bg-surface-card/95 px-3 py-1 text-[11px] font-bold text-emerald-700 shadow-lg backdrop-blur-sm dark:text-emerald-300 xl:inline-flex xl:items-center xl:gap-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live Synced Workspace
          </motion.div>

          <SpotlightCard className="p-5 shadow-[0_30px_70px_-24px_rgba(12,21,56,0.24)] backdrop-blur-[2px] sm:p-6">
            {/* Switcher bar inside preview */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
              <div className="flex items-center gap-1 rounded-xl bg-surface-muted p-1">
                {([10, 11, 12] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setPreviewClass(cls)}
                    className={cn(
                      "relative rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors",
                      previewClass === cls
                        ? "text-white"
                        : "text-ink-muted hover:text-ink-primary",
                    )}
                  >
                    {previewClass === cls && (
                      <motion.span
                        layoutId="hero-preview-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-brand shadow-sm"
                      />
                    )}
                    <span className="relative z-10">Class {cls}</span>
                  </button>
                ))}
              </div>
              <BoardBadge board={current.board} />
            </div>

            {/* Animated preview content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={previewClass}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="pt-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">
                      My Academic Universe
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink-primary">
                      {current.heading}
                    </h2>
                    <p className="text-xs font-medium text-ink-muted">
                      {current.subheading}
                    </p>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <Layers className="h-3 w-3" />
                      {current.badge}
                    </span>
                  </div>
                  <ProgressRing
                    value={current.ringValue}
                    size={98}
                    strokeWidth={8}
                    color={current.ringColor}
                    sublabel={current.ringSub}
                  />
                </div>

                {/* Subject Progress Bars */}
                <div className="mt-5 space-y-3">
                  {current.subjects.map((sub) => (
                    <div key={sub.name}>
                      <div className="mb-1 flex items-center justify-between text-xs font-semibold">
                        <span className="text-ink-primary">{sub.name}</span>
                        <span className="text-ink-muted">{sub.pct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${sub.pct}%` }}
                          transition={{ duration: 0.48, ease: MOTION_EASE }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: sub.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Action Tiles */}
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl border border-border-subtle bg-surface-canvas/90 p-3">
                    <BookOpen className="h-4 w-4 text-brand" />
                    <p className="mt-1.5 text-[11px] font-semibold text-ink-muted">
                      Today&apos;s Focus
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-snug text-ink-primary">
                      {current.focus}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-surface-canvas/90 p-3">
                    <ClipboardCheck className="h-4 w-4 text-brand-violet" />
                    <p className="mt-1.5 text-[11px] font-semibold text-ink-muted">
                      Next School Test
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-snug text-ink-primary">
                      {current.nextTest}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-surface-canvas/90 p-3">
                    <NotebookPen className="h-4 w-4 text-amber-500" />
                    <p className="mt-1.5 text-[11px] font-semibold text-ink-muted">
                      Mistake Queue
                    </p>
                    <p className="mt-0.5 text-xs font-bold leading-snug text-ink-primary">
                      {current.mistakes} saved to revise
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] font-medium text-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Illustrative preview · Click a class to switch
                  </span>
                  <Link
                    href={`/setup?class=${previewClass}`}
                    className="font-bold text-brand hover:underline"
                  >
                    Open Class {previewClass} →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}

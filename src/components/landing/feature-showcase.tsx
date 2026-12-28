"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ClipboardCheck,
  FileSearch,
  Layers,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { Reveal, MOTION_EASE } from "@/components/ui/motion-primitives";
import { SpotlightCard } from "@/components/reactbits/spotlight-card";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    id: "semester",
    title: "Semester Navigator",
    label: "WBCHSE Signature",
    href: "/semester",
    icon: Layers,
    headline: "See exactly where you stand in every semester.",
    desc: "Navigate Semester I, II, III, or IV with syllabus, notes, textbook solutions, class test sets, practical guides, and revision trackers kept cleanly inside each period.",
    highlights: [
      "Horizontal semester switcher with live progress",
      "Separate streams for Science, Commerce & Humanities",
      "Configurable period labels for policy updates",
    ],
    visualTag: "Class 11 · Semester II (45% Complete)",
    visualRows: [
      { label: "Syllabus & Chapter Notes", status: "Ready", tone: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
      { label: "Textbook Solutions", status: "Sample", tone: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
      { label: "Practicals & Viva Guide", status: "In Progress", tone: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
    ],
  },
  {
    id: "school-tests",
    title: "My School Tests",
    label: "Year-Round Value",
    href: "/tests/new",
    icon: ClipboardCheck,
    headline: "Generate a custom practice exam for any school unit test.",
    desc: "Pick Class → Subject → Test Type → Chapters → Marks (for example, Class 10 Mathematics, Chapters 3–5, 30 Marks). Attempt with a calm timer that survives a browser refresh.",
    highlights: [
      "Refresh-resilient autosaved exam attempts",
      "Auto-scored MCQs + marking-scheme written self-eval",
      "One-click push of missed questions to Mistake Notebook",
    ],
    visualTag: "Custom Test Builder",
    visualRows: [
      { label: "Board / Class", status: "WBBSE · Class 10", tone: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
      { label: "Selected Chapters", status: "3 Chapters", tone: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
      { label: "Duration & Marks", status: "25 min · 30 Marks", tone: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
    ],
  },
  {
    id: "papers",
    title: "Question Intelligence",
    label: "Smart Papers",
    href: "/exams",
    icon: FileSearch,
    headline: "Every question unlocked — not locked inside a flat PDF.",
    desc: "Filter by board, class, semester, subject, year, difficulty, and marks. Expand any question to view its chapter tag, reviewed model answer, explanation, marking scheme, and similar practice.",
    highlights: [
      "Step-by-step marking point breakdown",
      "Bilingual EN / বাংলা toggle inside question cards",
      "Save directly to Revision or Mistake Notebook",
    ],
    visualTag: "Question Card Preview",
    visualRows: [
      { label: "Marks & Topic", status: "3 Marks · Thermodynamics", tone: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300" },
      { label: "Marking Scheme", status: "3 Step Checkpoints", tone: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
      { label: "Online Attempt", status: "Enabled", tone: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
    ],
  },
  {
    id: "mistakes",
    title: "Mistake Notebook",
    label: "Retention Engine",
    href: "/mistakes",
    icon: NotebookPen,
    headline: "Turn every wrong answer into your sharpest revision list.",
    desc: "Organise slips into 6 categories — Conceptual, Calculation, Incomplete, Formula, Forgotten Fact, or Time Management — then track reattempts until mastered.",
    highlights: [
      "Automatic categorization & filter pills",
      "Reattempt counter and resolution status",
      "Works year-round even after finishing past papers",
    ],
    visualTag: "6 Smart Mistake Categories",
    visualRows: [
      { label: "Conceptual Gap", status: "1 Active", tone: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
      { label: "Incorrect Formula", status: "1 Active", tone: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300" },
      { label: "Calculation Error", status: "Mastered", tone: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
    ],
  },
  {
    id: "tutor",
    title: "AI Study Companion",
    label: "Grounded Preview",
    href: "/tutor",
    icon: Sparkles,
    headline: "Context-aware help anchored to verified material.",
    desc: "Understands your class, board, semester, and chapter before explaining in teacher-style or simpler English / Bengali. Always cites verified platform notes rather than guessing.",
    highlights: [
      "Mode switch: Teacher-style · Simpler · বাংলা",
      "Streaming explanation UI with source citations",
      "Honest fallback when verified notes are unavailable",
    ],
    visualTag: "Grounded Context Preview",
    visualRows: [
      { label: "Active Context", status: "WBCHSE · C11 · Sem II", tone: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
      { label: "Source Reference", status: "Verified Sample Note", tone: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
      { label: "Output Language", status: "English / বাংলা", tone: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
    ],
  },
];

export function FeatureShowcaseSection() {
  const [activeId, setActiveId] = useState(FEATURES[0].id);
  const current = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  return (
    <section className="relative overflow-hidden bg-band-tint py-18 lg:py-24">
      {/* Subtle drifting violet-blue aura behind feature panel */}
      <div
        aria-hidden="true"
        className="syllvix-drift-2 pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-[#7C3AED]/12 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="syllvix-drift-1 pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-[#06B6D4]/12 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            What Makes It Different
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
            Designed like a study OS, not a link directory
          </h2>
        </div>
      </Reveal>

      {/* Feature tabs */}
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {FEATURES.map((feat) => {
          const Icon = feat.icon;
          const isActive = feat.id === activeId;
          return (
            <button
              key={feat.id}
              type="button"
              onClick={() => setActiveId(feat.id)}
              className={cn(
                "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                isActive
                  ? "border-transparent text-white"
                  : "border-border-subtle bg-surface-card text-ink-secondary hover:text-ink-primary",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="feature-showcase-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-brand shadow-[0_6px_18px_-6px_rgba(51,92,255,0.6)]"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{feat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Feature Panel */}
      <SpotlightCard className="mt-8 p-6 shadow-[0_24px_60px_-28px_rgba(12,21,56,0.2)] sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 16, scale: 0.99 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -16, scale: 0.99 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="grid items-center gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
                {current.label}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-primary sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {current.desc}
              </p>

              <ul className="mt-5 space-y-2.5">
                {current.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm font-medium text-ink-primary">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {h}
                  </li>
                ))}
              </ul>

              <Link
                href={current.href}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_-6px_rgba(51,92,255,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover"
              >
                Open {current.title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-surface-canvas p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {current.visualTag}
                </p>
                <div className="mt-4 space-y-3">
                  {current.visualRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-card px-4 py-3"
                    >
                      <span className="text-sm font-semibold text-ink-primary">{row.label}</span>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${row.tone}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </SpotlightCard>
      </div>
    </section>
  );
}

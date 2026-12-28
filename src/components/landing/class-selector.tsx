"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Award, GraduationCap, Layers } from "lucide-react";
import { useAcademic } from "@/lib/academic-context";
import { BoardBadge } from "@/components/ui/badges";
import { Reveal } from "@/components/ui/motion-primitives";
import { SpotlightCard } from "@/components/reactbits/spotlight-card";
import { DotPatternMask } from "@/components/reactbits/background-effects";
import type { ClassNumber } from "@/lib/types";

const TRACKS: {
  classNumber: ClassNumber;
  board: "WBBSE" | "WBCHSE";
  title: string;
  subtitle: string;
  tagBn: string;
  accent: string;
  spotlight: string;
  icon: typeof Award;
  points: string[];
}[] = [
  {
    classNumber: 10,
    board: "WBBSE",
    title: "Class 10 — Madhyamik",
    subtitle: "Structured annual preparation & school summative tests",
    tagBn: "মাধ্যমিক প্রস্তুতি",
    accent: "from-[#335CFF] to-[#06B6D4]",
    spotlight: "rgba(51, 92, 255, 0.14)",
    icon: Award,
    points: [
      "Madhyamik syllabus & chapter solutions",
      "Previous-year & model question papers",
      "Subject-wise school test builder",
      "Final revision planner & mistake notebook",
    ],
  },
  {
    classNumber: 11,
    board: "WBCHSE",
    title: "Class 11 — Semester Hub",
    subtitle: "Science, Commerce & Humanities with semester tracking",
    tagBn: "একাদশ · সেমিস্টার",
    accent: "from-[#7C3AED] to-[#335CFF]",
    spotlight: "rgba(124, 58, 237, 0.14)",
    icon: Layers,
    points: [
      "Interactive Semester I & II Navigator",
      "Stream-based subjects & chapter notes",
      "Class tests & lab practical guides",
      "HS foundation readiness tracker",
    ],
  },
  {
    classNumber: 12,
    board: "WBCHSE",
    title: "Class 12 — HS Final",
    subtitle: "Semester III & IV focus with board-exam readiness",
    tagBn: "দ্বাদশ · উচ্চমাধ্যমিক",
    accent: "from-[#10B981] to-[#06B6D4]",
    spotlight: "rgba(16, 185, 129, 0.14)",
    icon: GraduationCap,
    points: [
      "Semester-specific resources & papers",
      "Practical & project checklist support",
      "High-weightage revision & marking schemes",
      "Targeted weak-topic reattempts",
    ],
  },
];

export function ClassSelectorSection() {
  const router = useRouter();
  const { setClassQuick } = useAcademic();

  const handleSelect = (cls: ClassNumber) => {
    setClassQuick(cls, cls === 10 ? "general" : "science");
    router.push(`/setup?class=${cls}`);
  };

  return (
    <section className="relative overflow-hidden bg-band-tint py-16 lg:py-22">
      <DotPatternMask />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            Choose Your Academic Path
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
            Separate structures built for each West Bengal board
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            WBBSE Class 10 Madhyamik and WBCHSE Class 11–12 semesters are never mixed.
            Select your class to load its dedicated syllabus, papers, and tools.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {TRACKS.map((track, idx) => {
          const Icon = track.icon;
          return (
            <Reveal key={track.classNumber} delay={idx * 0.08} className="h-full">
              <SpotlightCard
                spotlightColor={track.spotlight}
                className="h-full shadow-sm transition-transform duration-200 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-20px_rgba(51,92,255,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => handleSelect(track.classNumber)}
                  className="group flex h-full w-full flex-col p-6 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${track.accent} text-white shadow-sm transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <BoardBadge board={track.board} />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold tracking-tight text-ink-primary">
                    {track.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-brand">
                    {track.tagBn}
                  </p>
                  <p className="mt-2 text-sm text-ink-secondary">{track.subtitle}</p>

                  <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ink-secondary">
                    {track.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 text-sm font-bold text-ink-primary">
                    <span>Enter Class {track.classNumber}</span>
                    <ArrowRight className="h-4 w-4 text-brand transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </button>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <p className="mt-8 text-center text-xs text-ink-muted">
        CBSE support is planned after our West Bengal launch. Because the WBCHSE semester format
        remains editable, all periods and exam patterns live cleanly inside SQLite.
      </p>
      </div>
    </section>
  );
}

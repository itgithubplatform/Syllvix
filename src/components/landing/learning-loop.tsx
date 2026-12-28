"use client";

import React from "react";
import {
  BookOpen,
  CalendarCheck2,
  ClipboardList,
  Compass,
  Repeat2,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/ui/motion-primitives";
import { DotPatternMask } from "@/components/reactbits/background-effects";
import { SpotlightCard } from "@/components/reactbits/spotlight-card";

const STEPS = [
  {
    step: "01",
    title: "Understand Journey",
    desc: "Board, class, semester, stream, and active subjects shape every screen.",
    icon: Compass,
    accent: "from-[#335CFF] to-[#06B6D4]",
  },
  {
    step: "02",
    title: "Learn Clearly",
    desc: "Structured chapter notes, formulas, and English/Bengali explanations.",
    icon: BookOpen,
    accent: "from-[#7C3AED] to-[#335CFF]",
  },
  {
    step: "03",
    title: "Practise Daily",
    desc: "Custom school tests, chapter banks, and question paper intelligence.",
    icon: ClipboardList,
    accent: "from-[#06B6D4] to-[#10B981]",
  },
  {
    step: "04",
    title: "Evaluate Fairly",
    desc: "Auto-scored MCQs plus marking-scheme guided written self-review.",
    icon: ShieldCheck,
    accent: "from-[#10B981] to-[#22D3EE]",
  },
  {
    step: "05",
    title: "Improve Weak Areas",
    desc: "Every saved error is grouped into 6 mistake types for quick revision.",
    icon: Repeat2,
    accent: "from-[#F59E0B] to-[#F97316]",
  },
  {
    step: "06",
    title: "Stay Exam-Ready",
    desc: "Calendar milestones and readiness progress rings update continuously.",
    icon: CalendarCheck2,
    accent: "from-[#EC4899] to-[#7C3AED]",
  },
];

export function LearningLoopSection() {
  return (
    <section className="relative overflow-hidden bg-band-navy py-18 text-white lg:py-24">
      {/* Subtle light dot matrix backdrop on Deep Academic Navy */}
      <DotPatternMask variant="light" className="opacity-65" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-cyan-300">
              Continuous Improvement
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              The complete student learning loop
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Not a static pile of PDFs. Every note, test, and mistake feeds directly back
              into what you should study next.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 0.06} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(99, 136, 255, 0.22)"
                  className="h-full rounded-2xl border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-extrabold tracking-widest text-cyan-300/80">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

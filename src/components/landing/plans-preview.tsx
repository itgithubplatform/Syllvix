import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/motion-primitives";
import { SampleBadge } from "@/components/ui/badges";
import {
  AnimatedGradientBorder,
  DotPatternMask,
} from "@/components/reactbits/background-effects";

const PLANS = [
  {
    name: "Free Explorer",
    price: "₹0",
    period: "Always free",
    highlight: false,
    items: [
      "Basic study library & syllabus structure",
      "Selected model papers & explanations",
      "Personal dashboard & Mistake Notebook",
    ],
  },
  {
    name: "Student Plus",
    price: "₹49–₹99",
    period: "per month (indicative)",
    highlight: true,
    items: [
      "Expanded chapter solutions & analytics",
      "Personal revision planner & weak areas",
      "Unlimited custom school test builder",
    ],
  },
  {
    name: "Exam Preparation",
    price: "₹199–₹399",
    period: "per package (indicative)",
    highlight: false,
    items: [
      "Curated Madhyamik / HS exam packs",
      "Extra full-syllabus mock examinations",
      "Marking-scheme breakdown sets",
    ],
  },
];

export function PlansPreviewSection() {
  return (
    <section className="relative overflow-hidden border-t border-border-subtle bg-surface-card py-18 lg:py-24">
      <DotPatternMask className="opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <SampleBadge label="Indicative Test Pricing — Everything Open in Preview" />
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-primary sm:text-4xl">
              Core academic access stays genuinely free
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-secondary">
              No payment wall or login required to explore Syllvix today. Final plans
              and teacher contributor tools launch in later phases.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
          {PLANS.map((plan, idx) => (
            <Reveal key={plan.name} delay={idx * 0.07} className="h-full">
              {plan.highlight ? (
                <AnimatedGradientBorder className="h-full transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-cyan-300">{plan.name}</p>
                      <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Most Popular
                      </span>
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-3xl font-extrabold tracking-tight">
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-xs text-blue-100/80">{plan.period}</p>
                    <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                          <span className="text-slate-100">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AnimatedGradientBorder>
              ) : (
                <div className="flex h-full flex-col rounded-3xl border border-border-subtle bg-surface-canvas p-6 text-ink-primary transition-all duration-200 hover:-translate-y-1 hover:border-brand-border">
                  <p className="text-sm font-bold text-brand">{plan.name}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted">{plan.period}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="text-ink-secondary">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          ))}
        </div>

        {/* Final Aurora-lit Brand CTA Banner */}
        <Reveal delay={0.14}>
          <div className="relative mt-14 overflow-hidden rounded-3xl bg-band-navy p-8 text-center text-white shadow-[0_28px_70px_-24px_rgba(12,21,56,0.55)] sm:p-12">
            <DotPatternMask variant="light" className="opacity-50" />
            <div
              aria-hidden="true"
              className="syllvix-drift-1 pointer-events-none absolute -left-16 -top-20 h-60 w-60 rounded-full bg-[#335CFF]/35 blur-[80px]"
            />
            <div
              aria-hidden="true"
              className="syllvix-drift-2 pointer-events-none absolute -bottom-20 -right-16 h-60 w-60 rounded-full bg-[#06B6D4]/30 blur-[80px]"
            />

            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                Ready to make{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-200 to-violet-300 bg-clip-text text-transparent">
                  Syllvix
                </span>{" "}
                your study home?
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300 sm:text-base">
                Select your class, board, medium, and subjects in under 30 seconds — no
                sign-up required right now.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/setup"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-extrabold text-[#0C1538] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-50"
                >
                  Choose Class & Build Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/exams"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Browse Exam Centre
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

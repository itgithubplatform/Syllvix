"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Open-source–style ambient background primitives (React Bits / Magic UI / Aceternity inspired).
 * Implemented with pure GPU-composited CSS transforms and SVG masks so they stay silky at 60fps
 * on budget student phones and respect prefers-reduced-motion automatically.
 */

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {/* Primary Royal Blue blob */}
      <div className="syllvix-drift-1 absolute -top-36 left-[12%] h-[420px] w-[520px] rounded-full bg-[#335CFF]/18 blur-[100px] dark:bg-[#4F74FF]/22" />
      {/* Secondary Indigo Violet blob */}
      <div className="syllvix-drift-2 absolute -top-24 right-[8%] h-[380px] w-[480px] rounded-full bg-[#7C3AED]/16 blur-[100px] dark:bg-[#8B5CF6]/20" />
      {/* Accent Cyan Pulse blob */}
      <div className="syllvix-drift-3 absolute bottom-[-120px] left-[38%] h-[340px] w-[460px] rounded-full bg-[#06B6D4]/14 blur-[95px] dark:bg-[#06B6D4]/16" />
    </div>
  );
}

export function DotPatternMask({
  className,
  variant = "brand",
}: {
  className?: string;
  variant?: "brand" | "light";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        variant === "brand" ? "syllvix-dot-pattern" : "syllvix-dot-pattern-light",
        className,
      )}
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 72% at 50% 42%, #000 35%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 80% 72% at 50% 42%, #000 35%, transparent 100%)",
      }}
    />
  );
}

export function GridMaskBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 bg-academic-grid", className)}
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 75% 70% at 50% 35%, #000 40%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 75% 70% at 50% 35%, #000 40%, transparent 100%)",
      }}
    />
  );
}

export function AnimatedGradientBorder({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "syllvix-border-beam relative rounded-3xl p-[1.5px] shadow-[0_24px_60px_-24px_rgba(51,92,255,0.45)]",
        className,
      )}
    >
      <div className="relative h-full w-full rounded-[22.5px] bg-brand-gradient p-6 text-white">
        {children}
      </div>
    </div>
  );
}

export function MarqueeStrip({ items }: { items: string[] }) {
  const repeated = [...items, ...items];
  return (
    <div
      aria-label="Platform highlights"
      className="relative overflow-hidden border-y border-border-subtle bg-surface-card/70 py-3.5 backdrop-blur-sm"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface-canvas to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface-canvas to-transparent sm:w-28"
      />
      <div className="syllvix-marquee flex w-max items-center gap-8">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-ink-secondary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#335CFF] to-[#06B6D4]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

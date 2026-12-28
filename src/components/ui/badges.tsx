import React from "react";
import { cn } from "@/lib/utils";

export function SampleBadge({ className, label = "Sample Data" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      {label}
    </span>
  );
}

export function BoardBadge({
  board,
  className,
}: {
  board: "WBBSE" | "WBCHSE";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide",
        board === "WBBSE"
          ? "bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
          : "bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20",
        className,
      )}
    >
      {board}
    </span>
  );
}

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "blue" | "violet" | "mint" | "cyan" | "amber" | "rose";
  className?: string;
}) {
  const tones = {
    neutral: "bg-surface-muted text-ink-secondary border-border-subtle",
    blue: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
    violet: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20",
    mint: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
    cyan: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20",
    amber: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
    rose: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

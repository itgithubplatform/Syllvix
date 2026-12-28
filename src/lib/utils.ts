import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}

export function createClientId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export const MISTAKE_CATEGORY_META = {
  conceptual: {
    label: "Conceptual Gap",
    labelBn: "ধারণাগত ভুল",
    color: "#7C3AED",
    bgClass: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20",
  },
  calculation: {
    label: "Calculation Error",
    labelBn: "গণনার ভুল",
    color: "#2563EB",
    bgClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
  },
  incomplete: {
    label: "Incomplete Answer",
    labelBn: "অসম্পূর্ণ উত্তর",
    color: "#F59E0B",
    bgClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
  },
  formula: {
    label: "Incorrect Formula",
    labelBn: "ভুল সূত্র",
    color: "#06B6D4",
    bgClass: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20",
  },
  forgotten_fact: {
    label: "Forgotten Fact",
    labelBn: "ভুলে যাওয়া তথ্য",
    color: "#10B981",
    bgClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
  },
  time_management: {
    label: "Time Management",
    labelBn: "সময় ব্যবস্থাপনা",
    color: "#F43F5E",
    bgClass: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20",
  },
} as const;

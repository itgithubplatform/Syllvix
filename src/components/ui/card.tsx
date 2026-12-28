import React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn/ui-aligned Card surface using Syllvix tokens.
 */
export function Card({
  children,
  className,
  interactive = false,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border-subtle bg-surface-card p-5 shadow-[0_1px_2px_rgba(12,21,56,0.04)] transition-all duration-200",
        interactive &&
          "hover:-translate-y-0.5 hover:border-brand-border hover:shadow-[0_14px_34px_-16px_rgba(51,92,255,0.22)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-xl bg-surface-muted", className)}
      aria-hidden="true"
    />
  );
}

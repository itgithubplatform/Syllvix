import React from "react";
import { cn } from "@/lib/utils";

/**
 * React Bits-inspired ShinyText shimmer for brand labels & eyebrow badges.
 */
export function ShinyText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("syllvix-shiny-text font-extrabold", className)}>
      {children}
    </span>
  );
}

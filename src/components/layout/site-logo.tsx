import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Clean brand logo emblem for Syllvix using the signature Navy -> Royal Blue -> Cyan palette.
 */
export function SiteLogo({
  href = "/",
  compact = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 group focus-visible:rounded-xl",
        className,
      )}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-[0_6px_18px_-6px_rgba(51,92,255,0.65)] transition-transform duration-200 group-hover:scale-105">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M4.5 7.5L12 3.5L19.5 7.5L12 11.5L4.5 7.5Z" fill="#22D3EE" />
          <path
            d="M7 11.8V16.2C7 17.5 9.2 19 12 19C14.8 19 17 17.5 17 16.2V11.8L12 14.5L7 11.8Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          <circle cx="19.5" cy="14" r="1.6" fill="#34D399" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-extrabold tracking-tight text-ink-primary">
            Syll<span className="text-brand">vix</span>
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            {siteConfig.shortLabel}
          </span>
        </span>
      )}
    </Link>
  );
}

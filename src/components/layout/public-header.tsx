"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SiteLogo } from "./site-logo";
import { useTheme } from "@/lib/theme-context";
import { useAcademic } from "@/lib/academic-context";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function PublicHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { profile, setMedium } = useAcademic();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-surface-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <SiteLogo />

        {/* Desktop Nav with sliding active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border-subtle bg-surface-card p-1 lg:flex"
        >
          {siteConfig.publicNav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            // Spec suggests optionally hiding Semester Hub for Class 10 once configured
            const isHiddenForClass10 =
              item.href === "/semester" &&
              profile.isConfigured &&
              profile.classNumber === 10;

            if (isHiddenForClass10) return null;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors duration-200",
                  active
                    ? "text-white"
                    : "text-ink-secondary hover:text-ink-primary",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="public-nav-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-0 rounded-full bg-brand shadow-[0_4px_14px_-4px_rgba(51,92,255,0.55)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Medium Switch */}
          <div className="hidden items-center rounded-full border border-border-subtle bg-surface-card p-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setMedium("en")}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                profile.medium === "en"
                  ? "bg-brand text-white"
                  : "text-ink-muted hover:text-ink-primary",
              )}
              aria-label="Switch interface to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setMedium("bn")}
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-bold transition-colors",
                profile.medium === "bn"
                  ? "bg-brand text-white"
                  : "text-ink-muted hover:text-ink-primary",
              )}
              aria-label="Switch interface to Bengali"
            >
              বাং
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface-card text-ink-secondary transition-colors hover:text-ink-primary"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href={profile.isConfigured ? "/dashboard" : "/setup"}
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "hidden rounded-full sm:inline-flex",
            )}
          >
            <span>{profile.isConfigured ? "Open Workspace" : "Choose Your Class"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface-card text-ink-primary lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border-subtle bg-surface-card lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {siteConfig.publicNav.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                      active
                        ? "bg-[#101A40] text-white dark:bg-blue-600"
                        : "text-ink-secondary hover:bg-surface-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/setup"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                {profile.isConfigured ? "Change Class & Subjects" : "Choose Your Class"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

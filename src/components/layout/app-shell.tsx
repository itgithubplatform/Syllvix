"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileSearch,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  NotebookPen,
  Settings2,
  Sparkles,
  Sun,
  TrendingUp,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SiteLogo } from "./site-logo";
import { BoardBadge, SampleBadge } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";

const ICONS = {
  "layout-dashboard": LayoutDashboard,
  calendar: Calendar,
  layers: Layers,
  "book-open": BookOpen,
  "file-search": FileSearch,
  "clipboard-check": ClipboardCheck,
  "notebook-pen": NotebookPen,
  "trending-up": TrendingUp,
  sparkles: Sparkles,
} as const;

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { profile, curriculum, setMedium, setClassQuick } = useAcademic();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleNav = siteConfig.dashboardNav.filter((item) => {
    if ("hideForClass10" in item && item.hideForClass10 && profile.classNumber === 10) {
      return false;
    }
    return true;
  });

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Workspace navigation" className="space-y-1">
      {visibleNav.map((item) => {
        const Icon = ICONS[item.icon];
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : item.href === "/tests/new"
              ? pathname.startsWith("/tests") || pathname.startsWith("/results")
              : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-150",
              active
                ? "text-brand"
                : "text-ink-secondary hover:bg-surface-muted hover:text-ink-primary",
            )}
          >
            {active && (
              <motion.span
                layoutId="sidebar-active-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                className="absolute inset-0 rounded-xl bg-brand-soft border border-brand-border"
              />
            )}
            <Icon className="relative z-10 h-4 w-4 shrink-0" />
            <span className="relative z-10 truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-surface-canvas text-ink-primary">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border-subtle bg-surface-card p-4 lg:flex">
        <div className="px-1 pb-5">
          <SiteLogo />
        </div>

        {/* Active Context Card */}
        <div className="mb-5 rounded-2xl border border-border-subtle bg-surface-muted/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <BoardBadge board={profile.board} />
            <Link
              href="/setup"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <Settings2 className="h-3 w-3" />
              Switch
            </Link>
          </div>
          <p className="mt-2 text-sm font-bold text-ink-primary">
            Class {profile.classNumber} · {curriculum.streamLabel}
          </p>
          <p className="text-xs text-ink-muted">
            Session {profile.session} · {profile.medium === "bn" ? "বাংলা মাধ্যম" : "English"}
          </p>

          {/* Quick class jump */}
          <div className="mt-3 grid grid-cols-3 gap-1">
            {([10, 11, 12] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassQuick(cls, cls === 10 ? "general" : profile.stream)}
                className={cn(
                  "rounded-lg py-1 text-xs font-bold transition-colors",
                  profile.classNumber === cls
                    ? "bg-brand text-white shadow-sm"
                    : "bg-surface-card text-ink-muted hover:text-ink-primary border border-border-subtle",
                )}
              >
                C{cls}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">{renderNavLinks()}</div>

        <div className="mt-4 border-t border-border-subtle pt-4 space-y-2">
          <div className="flex items-center justify-between rounded-xl bg-surface-muted/70 px-3 py-2">
            <span className="text-xs font-semibold text-ink-secondary">Medium</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setMedium("en")}
                className={cn(
                  "rounded-md px-2 py-0.5 text-[11px] font-bold",
                  profile.medium === "en" ? "bg-brand text-white" : "text-ink-muted",
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setMedium("bn")}
                className={cn(
                  "rounded-md px-2 py-0.5 text-[11px] font-bold",
                  profile.medium === "bn" ? "bg-brand text-white" : "text-ink-muted",
                )}
              >
                বাং
              </button>
            </div>
          </div>
          <Link
            href="/"
            className="block rounded-xl px-3 py-2 text-center text-xs font-semibold text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary"
          >
            ← Back to Overview
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border-subtle bg-surface-card p-4 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between pb-4">
                <SiteLogo />
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle"
                  aria-label="Close sidebar"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                {renderNavLinks(() => setSidebarOpen(false))}
              </div>
              <div className="mt-4 border-t border-border-subtle pt-4">
                <Link
                  href="/setup"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-sm font-bold text-white"
                >
                  <Settings2 className="h-4 w-4" />
                  Switch Class / Board
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border-subtle bg-surface-canvas/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface-card lg:hidden"
              aria-label="Open workspace menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-extrabold tracking-tight text-ink-primary sm:text-xl">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden truncate text-xs font-medium text-ink-muted sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <SampleBadge className="hidden md:inline-flex" />
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-card text-ink-secondary transition-colors hover:text-ink-primary"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            {actions}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, CheckCircle2, Clock, Search } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { cn } from "@/lib/utils";

export function LibraryBrowserView() {
  const { profile, curriculum, chapterProgress, bookmarkedChapters, toggleBookmarkChapter } =
    useAcademic();
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [query, setQuery] = useState("");

  const subjects = curriculum.subjects;

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subjects
      .filter((s) => selectedSubject === "all" || s.slug === selectedSubject)
      .flatMap((s) =>
        s.chapters
          .filter(
            (ch) =>
              !q ||
              ch.title.toLowerCase().includes(q) ||
              ch.titleBn.toLowerCase().includes(q) ||
              ch.summary.toLowerCase().includes(q),
          )
          .map((ch) => ({
            ...ch,
            subjectName: s.name,
            subjectNameBn: s.nameBn,
            color: s.color,
          })),
      );
  }, [subjects, selectedSubject, query]);

  return (
    <AppShell
      title="Study Library"
      subtitle={`${profile.board} · Class ${profile.classNumber} · Notes, formulas, key takeaways & bilingual explanations`}
    >
      {/* Search + Subject Filter */}
      <div className="mb-6 space-y-3">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters in English or বাংলা…"
            className="w-full rounded-xl border border-border-subtle bg-surface-card py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-600"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSubject("all")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
              selectedSubject === "all"
                ? "border-transparent bg-[#101A40] text-white dark:bg-blue-600"
                : "border-border-subtle bg-surface-card text-ink-secondary hover:text-ink-primary",
            )}
          >
            All Subjects
          </button>
          {subjects.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSelectedSubject(sub.slug)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                selectedSubject === sub.slug
                  ? "border-transparent bg-[#101A40] text-white dark:bg-blue-600"
                  : "border-border-subtle bg-surface-card text-ink-secondary hover:text-ink-primary",
              )}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: sub.color }}
              />
              {profile.medium === "bn" ? sub.nameBn : sub.name}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredChapters.map((ch) => {
          const status = chapterProgress[ch.id] ?? "not_started";
          const saved = bookmarkedChapters.includes(ch.id);
          return (
            <Card key={ch.id} interactive className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                      style={{ backgroundColor: ch.color }}
                    >
                      {profile.medium === "bn" ? ch.subjectNameBn : ch.subjectName}
                    </span>
                    <Pill
                      tone={
                        status === "mastered"
                          ? "mint"
                          : status === "revised"
                            ? "cyan"
                            : status === "in_progress"
                              ? "amber"
                              : "neutral"
                      }
                    >
                      {status.replace("_", " ")}
                    </Pill>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookmarkChapter(ch.id)}
                    aria-label={saved ? "Remove bookmark" : "Bookmark chapter"}
                    className={cn(
                      "rounded-lg p-1.5 transition-colors",
                      saved
                        ? "text-amber-500 bg-amber-500/10"
                        : "text-ink-muted hover:bg-surface-muted",
                    )}
                  >
                    <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                  </button>
                </div>

                <h2 className="mt-3 text-lg font-extrabold text-ink-primary">
                  {profile.medium === "bn" ? ch.titleBn : ch.title}
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  {profile.medium === "bn" ? ch.summaryBn : ch.summary}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3.5">
                <div className="flex items-center gap-3 text-xs font-semibold text-ink-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {ch.estimatedMinutes} min
                  </span>
                  {status === "mastered" && (
                    <span className="inline-flex items-center gap-1 text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Mastered
                    </span>
                  )}
                </div>
                <Link
                  href={`/library/${ch.subjectSlug}/${ch.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Open Notes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredChapters.length === 0 && (
        <Card className="py-12 text-center">
          <p className="text-sm font-semibold text-ink-muted">
            No chapters matched your filter. Try clearing the search or switching classes.
          </p>
        </Card>
      )}
    </AppShell>
  );
}

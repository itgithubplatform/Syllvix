"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bookmark, CheckCircle2, FlaskConical, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { BoardBadge, SampleBadge } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { SAMPLE_CURRICULA } from "@/lib/data/curricula";
import { cn } from "@/lib/utils";
import type { ProgressStatus } from "@/lib/types";

export function ChapterReaderView({
  subjectSlug,
  chapterSlug,
}: {
  subjectSlug: string;
  chapterSlug: string;
}) {
  const {
    profile,
    chapterProgress,
    setChapterStatus,
    bookmarkedChapters,
    toggleBookmarkChapter,
  } = useAcademic();
  const [lang, setLang] = useState<"en" | "bn">(profile.medium);

  // Locate chapter across all configurable curricula so deep links always resolve
  let foundChapter = null as null | {
    board: "WBBSE" | "WBCHSE";
    classNumber: number;
    subjectName: string;
    subjectNameBn: string;
    color: string;
    chapter: (typeof SAMPLE_CURRICULA)[0]["subjects"][0]["chapters"][0];
  };

  for (const cur of SAMPLE_CURRICULA) {
    for (const sub of cur.subjects) {
      if (sub.slug === subjectSlug) {
        const ch = sub.chapters.find((c) => c.slug === chapterSlug);
        if (ch) {
          foundChapter = {
            board: cur.board,
            classNumber: cur.classNumber,
            subjectName: sub.name,
            subjectNameBn: sub.nameBn,
            color: sub.color,
            chapter: ch,
          };
          break;
        }
      }
    }
    if (foundChapter) break;
  }

  if (!foundChapter) {
    return (
      <AppShell title="Chapter Not Found">
        <Card className="py-12 text-center">
          <p className="text-sm text-ink-secondary">
            We couldn&apos;t find this sample chapter. Return to the Study Library to pick another.
          </p>
          <Link
            href="/library"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Library
          </Link>
        </Card>
      </AppShell>
    );
  }

  const { chapter, board, classNumber, subjectName, subjectNameBn } = foundChapter;
  const status = chapterProgress[chapter.id] ?? "not_started";
  const saved = bookmarkedChapters.includes(chapter.id);
  const notesList = lang === "bn" && chapter.notesBn.length > 0 ? chapter.notesBn : chapter.notes;

  return (
    <AppShell
      title={lang === "bn" ? chapter.titleBn : chapter.title}
      subtitle={`${board} · Class ${classNumber} · ${lang === "bn" ? subjectNameBn : subjectName}`}
      actions={
        <div className="flex items-center gap-1 rounded-xl border border-border-subtle bg-surface-card p-0.5">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-bold",
              lang === "en" ? "bg-blue-600 text-white" : "text-ink-muted",
            )}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("bn")}
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-bold",
              lang === "bn" ? "bg-blue-600 text-white" : "text-ink-muted",
            )}
          >
            বাংলা
          </button>
        </div>
      }
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/library"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-secondary hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Study Library
        </Link>
        <div className="flex items-center gap-2">
          <BoardBadge board={board} />
          <SampleBadge label="Reviewed Sample Notes" />
          <button
            type="button"
            onClick={() => toggleBookmarkChapter(chapter.id)}
            className={cn(
              "inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors",
              saved
                ? "border-amber-500/40 bg-amber-500/10 text-amber-600"
                : "border-border-subtle bg-surface-card text-ink-secondary",
            )}
          >
            <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <Card>
            <h2 className="text-lg font-extrabold text-ink-primary">
              {lang === "bn" ? "মূল ধারণা ও সংক্ষিপ্ত নোটস" : "Core Concepts & Summary Notes"}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {lang === "bn" ? chapter.summaryBn : chapter.summary}
            </p>
            <ul className="mt-4 space-y-3">
              {notesList.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-canvas p-3.5 text-sm leading-relaxed text-ink-primary"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-xs font-extrabold text-blue-600">
                    {idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </Card>

          {chapter.formulas.length > 0 && (
            <Card>
              <h2 className="text-base font-extrabold text-ink-primary">
                Key Formulas & Relations
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {chapter.formulas.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-violet-500/20 bg-violet-500/6 p-4"
                  >
                    <p className="text-xs font-bold text-violet-700 dark:text-violet-300">
                      {f.label}
                    </p>
                    <p className="mt-1.5 font-mono text-base font-bold text-ink-primary">
                      {f.expression}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">{f.note}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {chapter.practicalNote && (
            <Card className="border-cyan-500/25 bg-cyan-500/6">
              <div className="flex items-start gap-3">
                <FlaskConical className="mt-0.5 h-5 w-5 text-cyan-600 shrink-0" />
                <div>
                  <h3 className="text-sm font-extrabold text-ink-primary">
                    Practical & Viva Checkpoint
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">{chapter.practicalNote}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Right Side Progress & Actions */}
        <div className="space-y-4 lg:col-span-4">
          <Card>
            <h3 className="text-sm font-extrabold text-ink-primary">Chapter Mastery Status</h3>
            <p className="mt-1 text-xs text-ink-muted">Updates your dashboard rings immediately</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(
                [
                  { id: "not_started", label: "Not Started" },
                  { id: "in_progress", label: "In Progress" },
                  { id: "revised", label: "Revised" },
                  { id: "mastered", label: "Mastered" },
                ] as { id: ProgressStatus; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setChapterStatus(chapter.id, opt.id)}
                  className={cn(
                    "inline-flex items-center justify-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                    status === opt.id
                      ? "border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                      : "border-border-subtle bg-surface-canvas text-ink-secondary hover:text-ink-primary",
                  )}
                >
                  {status === opt.id && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {opt.label}
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-extrabold text-ink-primary">Exam Tips & Takeaways</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-secondary">
              {chapter.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Link
            href="/tutor"
            className="flex items-center justify-between rounded-2xl bg-[#101A40] p-4 text-white transition-transform hover:-translate-y-0.5 dark:bg-blue-600"
          >
            <div>
              <p className="text-xs font-bold text-cyan-300">Context-Aware Help</p>
              <p className="mt-0.5 text-sm font-extrabold">Ask AI Study Tutor</p>
            </div>
            <Sparkles className="h-5 w-5 text-cyan-300" />
          </Link>
        </div>
      </div>
    </AppShell>
  );
}

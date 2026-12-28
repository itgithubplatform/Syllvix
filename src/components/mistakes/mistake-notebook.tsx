"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { useAcademic } from "@/lib/academic-context";
import { MISTAKE_CATEGORY_META, cn } from "@/lib/utils";
import type { MistakeCategory } from "@/lib/types";

const CATEGORIES = Object.keys(MISTAKE_CATEGORY_META) as MistakeCategory[];

export function MistakeNotebookView() {
  const {
    curriculum,
    mistakes,
    addMistake,
    toggleMistakeResolved,
    incrementMistakeReattempt,
    deleteMistake,
  } = useAcademic();

  const [filterCat, setFilterCat] = useState<"ALL" | MistakeCategory>("ALL");
  const [showForm, setShowForm] = useState(false);

  const [subjectName, setSubjectName] = useState(curriculum.subjects[0]?.name ?? "Mathematics");
  const [chapterTitle, setChapterTitle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [userNote, setUserNote] = useState("");
  const [correctHint, setCorrectHint] = useState("");
  const [category, setCategory] = useState<MistakeCategory>("conceptual");

  const filtered = useMemo(
    () =>
      filterCat === "ALL"
        ? mistakes
        : mistakes.filter((m) => m.category === filterCat),
    [mistakes, filterCat],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !userNote.trim()) return;
    addMistake({
      subjectName,
      chapterTitle: chapterTitle.trim() || "General Revision",
      prompt: prompt.trim(),
      userNote: userNote.trim(),
      correctHint: correctHint.trim(),
      category,
    });
    setChapterTitle("");
    setPrompt("");
    setUserNote("");
    setCorrectHint("");
    setShowForm(false);
  };

  const openCount = mistakes.filter((m) => !m.resolved).length;

  return (
    <AppShell
      title="My Mistake Notebook"
      subtitle={`${openCount} active mistakes across 6 revision categories`}
      actions={
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Log Mistake
        </button>
      }
    >
      {/* Category Summary Pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilterCat("ALL")}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
            filterCat === "ALL"
              ? "border-transparent bg-[#101A40] text-white dark:bg-blue-600"
              : "border-border-subtle bg-surface-card text-ink-secondary",
          )}
        >
          All ({mistakes.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = mistakes.filter((m) => m.category === cat).length;
          const meta = MISTAKE_CATEGORY_META[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                filterCat === cat
                  ? meta.bgClass
                  : "border-border-subtle bg-surface-card text-ink-secondary",
              )}
            >
              {meta.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Add Mistake Drawer */}
      {showForm && (
        <Card className="mb-6 border-blue-500/30">
          <h2 className="text-base font-extrabold text-ink-primary">Log a New Mistake</h2>
          <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-ink-secondary">Subject</label>
              <select
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
              >
                {curriculum.subjects.map((s) => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-ink-secondary">Mistake Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MistakeCategory)}
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{MISTAKE_CATEGORY_META[c].label}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-ink-secondary">Chapter / Topic</label>
              <input
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="e.g. Quadratic Equations"
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-ink-secondary">Question or Concept</label>
              <input
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What question did you get wrong?"
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-ink-secondary">What went wrong?</label>
              <input
                required
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
                placeholder="e.g. Forgot minus sign inside formula"
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-ink-secondary">Correct Key Hint</label>
              <input
                value={correctHint}
                onChange={(e) => setCorrectHint(e.target.value)}
                placeholder="e.g. x = (−b ± √D)/2a"
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-border-subtle px-4 py-2 text-xs font-bold text-ink-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white"
              >
                Save to Notebook
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Mistake Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => {
          const meta = MISTAKE_CATEGORY_META[item.category];
          return (
            <Card
              key={item.id}
              className={cn(
                "flex flex-col justify-between gap-4",
                item.resolved && "opacity-75 border-emerald-500/30",
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-bold",
                      meta.bgClass,
                    )}
                  >
                    {meta.label}
                  </span>
                  <span className="text-xs font-semibold text-ink-muted">
                    {item.subjectName} · {item.chapterTitle}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-ink-primary">{item.prompt}</h3>
                <p className="mt-1.5 text-sm text-rose-700 dark:text-rose-300">
                  <strong>Why missed:</strong> {item.userNote}
                </p>
                {item.correctHint && (
                  <p className="mt-1.5 rounded-xl bg-emerald-500/8 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <strong>Key Fix:</strong> {item.correctHint}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleMistakeResolved(item.id)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors",
                      item.resolved
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-surface-muted text-ink-secondary hover:text-emerald-600",
                    )}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {item.resolved ? "Mastered" : "Mark Mastered"}
                  </button>
                  <button
                    type="button"
                    onClick={() => incrementMistakeReattempt(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-bold text-ink-secondary hover:text-blue-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reattempted ({item.reattempts})
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => deleteMistake(item.id)}
                  className="rounded-lg p-1.5 text-ink-muted hover:bg-rose-500/10 hover:text-rose-600"
                  aria-label="Delete mistake entry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}

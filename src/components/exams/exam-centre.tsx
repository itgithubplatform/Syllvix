"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, FileSearch, Filter, Search, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { BoardBadge, Pill, SampleBadge } from "@/components/ui/badges";
import { SAMPLE_PAPERS } from "@/lib/data/papers";
import { useAcademic } from "@/lib/academic-context";

export function ExamCentreView() {
  const { profile } = useAcademic();
  const [boardFilter, setBoardFilter] = useState<string>("ALL");
  const [classFilter, setClassFilter] = useState<string>("ALL");
  const [sourceFilter, setSourceFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_PAPERS.filter((p) => {
      if (boardFilter !== "ALL" && p.board !== boardFilter) return false;
      if (classFilter !== "ALL" && String(p.classNumber) !== classFilter) return false;
      if (sourceFilter !== "ALL" && p.sourceType !== sourceFilter) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.subjectName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [boardFilter, classFilter, sourceFilter, query]);

  return (
    <AppShell
      title="Exam Centre & Question Paper Intelligence"
      subtitle="Explore papers with model answers, explanations, marking schemes & online attempts"
      actions={
        <Link
          href="/tests/new"
          className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
        >
          + Custom School Test
        </Link>
      }
    >
      {/* Multi-facet Filter Bar */}
      <Card className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-muted">
            <Filter className="h-3.5 w-3.5" />
            Filter Papers
          </span>
          <button
            type="button"
            onClick={() => {
              setBoardFilter("ALL");
              setClassFilter("ALL");
              setSourceFilter("ALL");
              setQuery("");
            }}
            className="text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or subject…"
              className="w-full rounded-xl border border-border-subtle bg-surface-canvas py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <select
            aria-label="Filter by board"
            value={boardFilter}
            onChange={(e) => setBoardFilter(e.target.value)}
            className="rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
          >
            <option value="ALL">All Boards (WBBSE & WBCHSE)</option>
            <option value="WBBSE">WBBSE (Madhyamik)</option>
            <option value="WBCHSE">WBCHSE (HS / Semester)</option>
          </select>

          <select
            aria-label="Filter by class"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
          >
            <option value="ALL">All Classes (10–12)</option>
            <option value="10">Class 10</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>

          <select
            aria-label="Filter by paper source"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
          >
            <option value="ALL">All Paper Types</option>
            <option value="model_sample">Model Set (Sample)</option>
            <option value="school_test_sample">School Test (Sample)</option>
            <option value="teacher_set">Teacher Set (Sample)</option>
          </select>
        </div>

        <p className="mt-3 text-[11px] text-ink-muted">
          Currently viewing papers across WBBSE & WBCHSE. Your active workspace is Class{" "}
          <strong>{profile.classNumber}</strong> ({profile.board}).
        </p>
      </Card>

      {/* Papers Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((paper) => (
          <Card key={paper.id} interactive className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BoardBadge board={paper.board} />
                  <Pill tone="neutral">Class {paper.classNumber}</Pill>
                  <Pill tone="cyan">{paper.semesterLabel}</Pill>
                </div>
                <SampleBadge label={`${paper.year}`} />
              </div>

              <h2 className="mt-3 text-lg font-extrabold text-ink-primary">{paper.title}</h2>
              <p className="mt-1 text-xs font-medium text-ink-muted">{paper.licenceNote}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-secondary">
                <span className="inline-flex items-center gap-1">
                  <FileSearch className="h-3.5 w-3.5 text-blue-600" />
                  {paper.questionIds.length} structured questions
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-violet-600" />
                  {paper.durationMinutes} min · {paper.totalMarks} marks
                </span>
                {paper.allowOnlineAttempt && (
                  <span className="inline-flex items-center gap-1 text-emerald-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Marking scheme included
                  </span>
                )}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
              <span className="text-xs font-semibold text-ink-muted">
                Subject: {paper.subjectName}
              </span>
              <Link
                href={`/papers/${paper.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#101A40] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600"
              >
                Inspect Questions
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="py-12 text-center">
          <p className="text-sm font-semibold text-ink-muted">
            No sample papers match those filters. Reset filters to view all sets.
          </p>
        </Card>
      )}
    </AppShell>
  );
}

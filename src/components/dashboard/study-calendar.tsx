"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Clock, Plus, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { cn } from "@/lib/utils";
import type { StudyTaskItem } from "@/lib/types";

const DAYS: StudyTaskItem["day"][] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function StudyCalendarView() {
  const { curriculum, tasks, toggleTask, addTask, deleteTask } = useAcademic();
  const [activeDay, setActiveDay] = useState<"ALL" | StudyTaskItem["day"]>("ALL");
  const [title, setTitle] = useState("");
  const [subjectName, setSubjectName] = useState(curriculum.subjects[0]?.name ?? "Mathematics");
  const [day, setDay] = useState<StudyTaskItem["day"]>("Mon");
  const [duration, setDuration] = useState(40);
  const [priority, setPriority] = useState<"high" | "normal">("normal");

  const visibleTasks =
    activeDay === "ALL" ? tasks : tasks.filter((t) => t.day === activeDay);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      subjectName,
      day,
      durationMinutes: Number(duration) || 30,
      priority,
    });
    setTitle("");
  };

  return (
    <AppShell
      title="Study Calendar & Planner"
      subtitle="Organise weekly revision blocks across subjects and upcoming tests"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Add Task Form */}
        <Card className="lg:col-span-4 h-fit">
          <h2 className="text-base font-extrabold text-ink-primary">Add Study Block</h2>
          <p className="mt-1 text-xs text-ink-muted">Saved locally in your browser</p>

          <form onSubmit={handleAdd} className="mt-4 space-y-3.5">
            <div>
              <label className="text-xs font-bold text-ink-secondary" htmlFor="task-title">
                Task Title
              </label>
              <input
                id="task-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Solve 10 Trigonometry problems"
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm outline-none focus:border-blue-600"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-ink-secondary" htmlFor="task-sub">
                Subject
              </label>
              <select
                id="task-sub"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm outline-none focus:border-blue-600"
              >
                {curriculum.subjects.map((sub) => (
                  <option key={sub.id} value={sub.name}>
                    {sub.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-ink-secondary" htmlFor="task-day">
                  Day
                </label>
                <select
                  id="task-day"
                  value={day}
                  onChange={(e) => setDay(e.target.value as StudyTaskItem["day"])}
                  className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
                >
                  {DAYS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-ink-secondary" htmlFor="task-dur">
                  Minutes
                </label>
                <input
                  id="task-dur"
                  type="number"
                  min={10}
                  max={240}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-border-subtle bg-surface-canvas px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex gap-2">
              {(["normal", "high"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={cn(
                    "flex-1 rounded-xl border py-1.5 text-xs font-bold capitalize transition-colors",
                    priority === p
                      ? "border-blue-600 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                      : "border-border-subtle text-ink-muted",
                  )}
                >
                  {p === "high" ? "High Priority" : "Normal"}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Add to Planner
            </button>
          </form>
        </Card>

        {/* Weekly List */}
        <div className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveDay("ALL")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                activeDay === "ALL"
                  ? "border-transparent bg-[#101A40] text-white dark:bg-blue-600"
                  : "border-border-subtle bg-surface-card text-ink-secondary",
              )}
            >
              All Days ({tasks.length})
            </button>
            {DAYS.map((d) => {
              const count = tasks.filter((t) => t.day === d).length;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setActiveDay(d)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-bold transition-colors",
                    activeDay === d
                      ? "border-transparent bg-[#101A40] text-white dark:bg-blue-600"
                      : "border-border-subtle bg-surface-card text-ink-secondary",
                  )}
                >
                  {d} {count > 0 ? `(${count})` : ""}
                </button>
              );
            })}
          </div>

          <Card>
            {visibleTasks.length === 0 ? (
              <p className="py-8 text-center text-sm text-ink-muted">
                No study blocks scheduled for {activeDay}. Add one on the left!
              </p>
            ) : (
              <ul className="space-y-2.5">
                {visibleTasks.map((task) => (
                  <li
                    key={task.id}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3.5 transition-all",
                      task.completed
                        ? "border-emerald-500/25 bg-emerald-500/5"
                        : "border-border-subtle bg-surface-canvas",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
                      className="shrink-0"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <Circle className="h-5 w-5 text-ink-muted hover:text-blue-600" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-sm font-bold",
                          task.completed
                            ? "text-ink-muted line-through"
                            : "text-ink-primary",
                        )}
                      >
                        {task.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                        <span>{task.subjectName}</span>
                        <span>•</span>
                        <span>{task.day}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {task.durationMinutes} min
                        </span>
                        {task.priority === "high" && <Pill tone="amber">High</Pill>}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-rose-500/10 hover:text-rose-600"
                      aria-label="Delete study task"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import { BookOpen, Send, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { BoardBadge, SampleBadge } from "@/components/ui/badges";
import { useAcademic } from "@/lib/academic-context";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citation?: string;
}

const PROMPTS = [
  "Explain discriminant in Quadratic Equations",
  "How does Carnot engine efficiency work?",
  "What is Snell's law in simple words?",
  "Help me structure a 4-mark History answer",
];

function buildGroundedReply(
  query: string,
  mode: "teacher" | "simple",
  lang: "en" | "bn",
  board: string,
  classNum: number,
  chapters: { title: string; titleBn: string; notes: string[]; notesBn: string[]; formulas: { expression: string }[] }[],
): { content: string; citation?: string } {
  const q = query.toLowerCase();
  const match = chapters.find(
    (ch) =>
      q.includes(ch.title.toLowerCase().split(" ")[0]) ||
      ch.notes.some((n) => {
        const keywords = q.split(/\s+/).filter((w) => w.length > 4);
        return keywords.some((kw) => n.toLowerCase().includes(kw));
      }),
  );

  if (match) {
    const note = lang === "bn" ? match.notesBn[0] ?? match.notes[0] : match.notes[0];
    const formula = match.formulas[0]?.expression;
    if (lang === "bn") {
      return {
        content:
          mode === "simple"
            ? `[${board} · Class ${classNum}] সহজ ব্যাখ্যা: ${note}${formula ? ` মূল সূত্র: ${formula}।` : ""}`
            : `[${board} · Class ${classNum}] শিক্ষকের মতো ব্যাখ্যা — ${match.titleBn}:\n${note}${formula ? `\nসূত্র মনে রাখো: ${formula}` : ""}\nপরীক্ষার টিপ: ধাপে ধাপে এককসহ উত্তর লেখো।`,
        citation: `Verified Sample Note · ${match.title}`,
      };
    }
    return {
      content:
        mode === "simple"
          ? `[${board} · Class ${classNum}] Simple view: ${note}${formula ? ` Key formula to remember: ${formula}.` : ""}`
          : `[${board} · Class ${classNum}] Teacher-style explanation for "${match.title}":\n${note}${formula ? `\nCore Formula: ${formula}` : ""}\nExam tip: Write the formula first, substitute cleanly with units, and box the final answer.`,
      citation: `Verified Sample Note · ${match.title}`,
    };
  }

  return {
    content:
      lang === "bn"
        ? `এই প্রশ্নের জন্য এখনো কোনো যাচাইকৃত নোটস খুঁজে পাওয়া যায়নি (${board} Class ${classNum})। সঠিক উত্তর পেতে Study Library-র অধ্যায়গুলো দেখো অথবা প্রশ্নটি অন্যভাবে লেখো।`
        : `I couldn't find a verified platform note matching that exact query in your active ${board} Class ${classNum} sample library. Per our grounding policy, I won't guess beyond reviewed material — try asking about Quadratic Equations, Gases, Light, Thermodynamics, or Wave Optics.`,
  };
}

export function AiCompanionView() {
  const { profile, curriculum } = useAcademic();
  const [styleMode, setStyleMode] = useState<"teacher" | "simple">("teacher");
  const [lang, setLang] = useState<"en" | "bn">(profile.medium);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello! I'm the grounded AI Study Companion preview. I know you are exploring ${profile.board} Class ${profile.classNumber}. Ask a question about your active chapters — I only cite verified sample notes and say honestly when no note is found.`,
      citation: `${profile.board} · Class ${profile.classNumber} Context Loaded`,
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  const allChapters = curriculum.subjects.flatMap((s) => s.chapters);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setStreaming(true);

    const reply = buildGroundedReply(
      trimmed,
      styleMode,
      lang,
      profile.board,
      profile.classNumber,
      allChapters,
    );

    const assistantId = `a_${Date.now()}`;
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "", citation: reply.citation },
      ]);
      const words = reply.content.split(" ");
      let i = 0;
      const timer = setInterval(() => {
        i += 2;
        const partial = words.slice(0, i).join(" ");
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: partial } : m)),
        );
        if (i >= words.length) {
          clearInterval(timer);
          setStreaming(false);
        }
      }, 35);
    }, 400);
  };

  return (
    <AppShell
      title="AI Study Companion"
      subtitle="Context-aware preview grounded in verified sample notes (no external LLM API connected yet)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Chat Panel */}
        <Card className="flex h-[560px] flex-col lg:col-span-8 p-0 overflow-hidden">
          {/* Context Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface-muted/50 px-4 py-3">
            <div className="flex items-center gap-2">
              <BoardBadge board={profile.board} />
              <span className="text-xs font-bold text-ink-primary">
                Class {profile.classNumber} · {curriculum.streamLabel}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-lg border border-border-subtle bg-surface-card p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setStyleMode("teacher")}
                  className={cn(
                    "rounded-md px-2 py-0.5",
                    styleMode === "teacher" ? "bg-[#101A40] text-white dark:bg-blue-600" : "text-ink-muted",
                  )}
                >
                  Teacher
                </button>
                <button
                  type="button"
                  onClick={() => setStyleMode("simple")}
                  className={cn(
                    "rounded-md px-2 py-0.5",
                    styleMode === "simple" ? "bg-[#101A40] text-white dark:bg-blue-600" : "text-ink-muted",
                  )}
                >
                  Simpler
                </button>
              </div>
              <div className="flex rounded-lg border border-border-subtle bg-surface-card p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={cn(
                    "rounded-md px-2 py-0.5",
                    lang === "en" ? "bg-blue-600 text-white" : "text-ink-muted",
                  )}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={cn(
                    "rounded-md px-2 py-0.5",
                    lang === "bn" ? "bg-blue-600 text-white" : "text-ink-muted",
                  )}
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex",
                  m.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line",
                    m.role === "user"
                      ? "bg-blue-600 text-white"
                      : "border border-border-subtle bg-surface-canvas text-ink-primary",
                  )}
                >
                  {m.content}
                  {m.citation && (
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                      <BookOpen className="h-3 w-3" />
                      {m.citation}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {streaming && (
              <div className="flex items-center gap-1.5 px-2 text-xs font-semibold text-ink-muted">
                <Sparkles className="h-3.5 w-3.5 animate-pulse text-violet-500" />
                Checking verified notes…
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex items-center gap-2 border-t border-border-subtle bg-surface-card p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "তোমার অধ্যায় থেকে প্রশ্ন করো…"
                  : "Ask about a concept or formula in your class…"
              }
              className="flex-1 rounded-xl border border-border-subtle bg-surface-canvas px-3.5 py-2.5 text-sm outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              disabled={streaming || !input.trim()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </Card>

        {/* Suggested Prompts & Guardrails */}
        <div className="space-y-4 lg:col-span-4">
          <Card>
            <h3 className="text-sm font-extrabold text-ink-primary">Try a Sample Question</h3>
            <div className="mt-3 space-y-2">
              {PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendPrompt(p)}
                  className="w-full rounded-xl border border-border-subtle bg-surface-canvas p-3 text-left text-xs font-semibold text-ink-secondary transition-colors hover:border-blue-500/40 hover:text-ink-primary"
                >
                  {p}
                </button>
              ))}
            </div>
          </Card>

          <Card className="border-amber-500/25 bg-amber-500/6">
            <SampleBadge label="Phase 4 Preview Mode" />
            <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
              Responses are labelled and generated locally from verified sample notes only.
              In production, connect pgvector RAG + reviewed teacher explanations so AI stays
              grounded and teacher solutions remain the reference standard.
            </p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

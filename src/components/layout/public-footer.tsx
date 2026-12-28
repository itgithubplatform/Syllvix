import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SiteLogo } from "./site-logo";
import { SampleBadge } from "@/components/ui/badges";

export function PublicFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <SiteLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary">
              {siteConfig.description}
            </p>
            <div className="mt-4">
              <SampleBadge label="Auth-free Preview · Sample Academic Data" />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Academic Tracks
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/setup?class=10" className="hover:text-blue-600 transition-colors">
                  Class 10 · Madhyamik (WBBSE)
                </Link>
              </li>
              <li>
                <Link href="/setup?class=11" className="hover:text-blue-600 transition-colors">
                  Class 11 · Semester (WBCHSE)
                </Link>
              </li>
              <li>
                <Link href="/setup?class=12" className="hover:text-blue-600 transition-colors">
                  Class 12 · HS Final (WBCHSE)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Workspace Modules
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/dashboard" className="hover:text-blue-600 transition-colors">
                  My Academic Universe
                </Link>
              </li>
              <li>
                <Link href="/semester" className="hover:text-blue-600 transition-colors">
                  Semester Navigator
                </Link>
              </li>
              <li>
                <Link href="/exams" className="hover:text-blue-600 transition-colors">
                  Question Paper Intelligence
                </Link>
              </li>
              <li>
                <Link href="/tests/new" className="hover:text-blue-600 transition-colors">
                  My School Tests
                </Link>
              </li>
              <li>
                <Link href="/mistakes" className="hover:text-blue-600 transition-colors">
                  Mistake Notebook
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.sampleNotice}</p>
          <p className="shrink-0">© {new Date().getFullYear()} {siteConfig.name} · SQLite + Drizzle ORM</p>
        </div>
      </div>
    </footer>
  );
}

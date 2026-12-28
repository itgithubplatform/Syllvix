# Syllvix — Unified Student Platform (Classes 10, 11 & 12)

**One academic home. Every exam. Every semester.**

A modern, responsive **Next.js 15 + TypeScript + Tailwind CSS v4 + Framer Motion + Drizzle ORM + SQLite (`@libsql/client`)** platform built for West Bengal students (**WBBSE Madhyamik** and **WBCHSE Higher Secondary / Semester**).

> **No authentication integrated yet:** Every feature works out of the box using local browser state (`localStorage`) + local SQLite seed data.
> **Sample Data Notice:** All syllabus entries, exam periods, notes, and question sets are clearly labelled as **Sample Data**. Verify official syllabi and examination notices with WBBSE / WBCHSE before publishing.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Turbopack) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 with light + dark mode and `Manrope` + `Noto Sans Bengali` fonts
- **Motion:** Framer Motion (`150–300ms` transitions, sliding indicators, SVG progress rings, reduced-motion respected, minimal motion during timed exams)
- **Charts:** Recharts
- **Database & ORM:** **SQLite (`./data/syllvix.db`) + Drizzle ORM (`drizzle-orm/libsql`)** — *no PostgreSQL, no Prisma*
- **Validation:** Zod across API route handlers

## Getting Started

```bash
pnpm install
pnpm db:push
pnpm db:seed
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Inspect SQLite tables anytime with:

```bash
pnpm db:studio
```

Schema lives in [`src/db/schema.ts`](src/db/schema.ts), keeping WBBSE (Class 10 annual Madhyamik) and WBCHSE (Class 11–12 semester HS) strictly separated with editable `exam_periods` and `pattern_json`.

## API Endpoints

- `GET /api/health` — Syllvix & SQLite Drizzle connection/seed status
- `GET /api/curriculum?board=WBCHSE&class=11&stream=science` — configurable curricula from SQLite
- `GET /api/papers?board=WBBSE&class=10` — filtered papers from SQLite
- `POST /api/tests/generate` — Zod-validated custom test generator

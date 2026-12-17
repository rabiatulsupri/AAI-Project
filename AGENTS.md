# AGENTS.md

## What this is

A small public web form where schools and companies request an awareness
session (e.g. phishing, safe AI use). Requests are saved to a database for
the awareness team. No accounts, no login.

## Tech stack

- Next.js + TypeScript — pages and the code behind them
- SQLite + Prisma — stores every request in one table (`requests`)
- Tailwind CSS — styling
- Server actions — check the form on the server, then save it

## How to run it

- `npm install` — install packages
- `npm run dev` — start the app at http://localhost:3000
- `npx prisma studio` — view saved requests

## Where things live

- `docs/design-document.docx` — the source of truth for what to build
- `docs/specs/` — the three specs (copied from `docs/spec-templates/`)
- `design/ui-template.png` — the form design to match
- `src/` — application code

## How to work on it

- Specs come first: build from `docs/specs/`, one task at a time, in order.
  If behaviour changes, update `01-requirements.md` first.
- Follow `design/ui-template.png` for the form screen.
- Validate on the server (email format, date today or later, attendees 1–200,
  all required except notes). On error, save nothing, keep what was typed.
- Use Prisma for all database access; never build SQL from typed text. Keep
  `.env` and the database file out of Git.
- Every commit message uses conventional commits, e.g. `feat: add request form`.
- Not included: login, review step, statuses, emails, editing, uploads.

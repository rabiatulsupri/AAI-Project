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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

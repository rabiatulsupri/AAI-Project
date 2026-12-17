# Awareness Session Request – Tasks

Build one task at a time, in order. When a task is done, the AI changes its
Status to Done. At the end, you check the whole app against the specs.
If something is wrong, fix the spec first, then ask the AI to rebuild.

**Priority.** Every task is **High**, **Medium** or **Low**. Do High first.
Do Low only if time is left, and only if you ask.

**Commit.** After a task's checks pass, commit it with a conventional commit
message (`feat: …`, `chore: …` — see AGENTS.md) before starting the next task.

| Status | # | Task | Priority | Checks (from requirements §4) |
|--------|---|------|----------|-------------------------------|
| To do | 1 | Set up the app | High | AC-01 (header, footer, styling only) |
| To do | 2 | Create the requests table | High | AC-11 (table side) |
| To do | 3 | Build the form screen | High | AC-01 |
| To do | 4 | Write the validation rules and tests | High | AC-12 |
| To do | 5 | Wire Send: check, save, show errors | High | AC-02, AC-03, AC-04, AC-05, AC-06, AC-07, AC-11 |
| To do | 6 | Build the thank-you page | High | AC-02, AC-08, AC-09 |
| To do | 7 | Add the honeypot spam guard | Medium | AC-10 |
| To do | 8 | Simple list of saved requests | Low | U8 |

---

## Task 1 – Set up the app *(High)*

- **Goal:** The project runs at http://localhost:3000 with the shared header and footer, Tailwind styling, and Prisma installed; secrets and the database file can never be committed.
- **Files:** `package.json`, `src/app/layout.tsx`, `src/app/page.tsx` (placeholder), `src/app/globals.css`, `.gitignore`.
- **Check:** Open http://localhost:3000 → header ("Awareness Team", "Request a session") and footer ("Awareness Team · Questions? Contact the awareness team." as plain text) match `design/ui-template.png`. Run `git status` after creating `.env` → it is not listed (same for `prisma/dev.db`).

## Task 2 – Create the requests table *(High)*

- **Goal:** The SQLite file exists with the `requests` table exactly as in design §1.
- **Files:** `prisma/schema.prisma`, `.env` (`DATABASE_URL`), `prisma/dev.db` (generated).
- **Check:** Run `npx prisma migrate dev` then `npx prisma studio` → a `requests` table with all ten fields from design §1, including `created_at` set automatically. No rows yet.

## Task 3 – Build the form screen *(High)*

- **Goal:** `/` looks like `design/ui-template.png`: intro on the left, white "Session request" card on the right, all fields, helper texts, radio cards and Send button (not yet working).
- **Files:** `src/app/page.tsx`, `src/components/` (labelled field, radio cards, helper/error text).
- **Check:** Open http://localhost:3000 and compare with the template image: field order per Reference A, placeholders, red asterisks, "A number from 1 to 200." hint, the five example topics under Preferred topic, In person / Online radio cards that tint when selected, footer unchanged. The honeypot field exists in the page source but is not visible on screen.

## Task 4 – Write the validation rules and tests *(High)*

- **Goal:** Rules 1–5 of design §2 exist as plain functions in `src/lib/validation.ts`, covered by automated tests.
- **Files:** `src/lib/validation.ts`, `tests/validation.test.ts`.
- **Check:** Run `npm test` → all checks green (AC-12), including the edge values: email "abc" fails, yesterday fails / today passes, attendees 0 / 201 / 2.5 / "abc" fail, 1 and 200 pass, only "In person" and "Online" accepted.

## Task 5 – Wire Send: check, save, show errors *(High)*

- **Goal:** Clicking Send runs the server action — validate, then save via Prisma — with errors next to fields, typed values kept, and nothing saved on error.
- **Files:** `src/app/actions.ts`, `src/app/page.tsx` (render server errors, restore typed values).
- **Check:** Send the Reference B request → one new row in `npx prisma studio` (AC-02 save part, AC-11). Empty Contact person → red error under that field, typed values still in the form, no new row (AC-03). Bad email, yesterday's date, and attendees 0 / 201 / 2.5 each error under their field (AC-04, AC-05, AC-06). Turn JavaScript off, send an empty field → still errors, still nothing saved (AC-07). Change a Format radio's value to "Pizza" in devtools and send → error next to Format, nothing saved.

## Task 6 – Build the thank-you page *(High)*

- **Goal:** After a successful save the user lands on `/thank-you` with "Request received", the summary and a "Send another request" link; pasted markup stays plain text.
- **Files:** `src/app/thank-you/page.tsx`, `src/app/actions.ts` (redirect).
- **Check:** Send the Reference B request → summary shows Organisation, Topic, Format, Preferred date and Attendees — no name, no email, no notes (AC-02). Click "Send another request" → the empty form at `/` (AC-08). Put `<script>alert(1)</script>` in Preferred topic and send → shown exactly as typed, no popup (AC-09).

## Task 7 – Add the honeypot spam guard *(Medium)*

- **Goal:** Submissions that fill the hidden field are silently rejected on the server — nothing saved, no error revealed.
- **Files:** `src/app/actions.ts` — the honeypot check runs first, before validation (the hidden field itself is already in the DOM from Task 3, with `autocomplete="off"`).
- **Check:** Open devtools, make the honeypot field visible, type into it and Send → no new row in `npx prisma studio` (AC-10). A normal submission still saves.

## Task 8 – Simple list of saved requests *(Low — only if asked)*

- **Goal:** A plain list at `/requests` shows saved requests for the team, newest first — the optional U8.
- **Files:** `src/app/requests/page.tsx`. Before building, add this route to design §4 (and remove the "not included" line it now contradicts).
- **Check:** After sending the Reference B request, open /requests → the row appears with organisation, topic, format, date, attendees and created_at, as plain text. Names and emails are not shown on this public page.

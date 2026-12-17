# Awareness Session Request – Design

## 1. Tables

### `requests` – one row per sent request

| Field | Type | Required? | What it holds |
|-------|------|-----------|---------------|
| `id` | number | auto | Unique number for the row |
| `requester_name` | text | yes | Contact person |
| `requester_email` | text | yes | Email, validated before saving |
| `organisation` | text | yes | School or company name |
| `preferred_topic` | text | yes | Topic in the requester's own words |
| `format` | text | yes | `In person` or `Online` (exact values) |
| `preferred_date` | date | yes | Date the requester would like, server's today or later |
| `attendees` | number | yes | Whole number, 1 to 200 |
| `notes` | text | no | "Anything else", may be empty |
| `created_at` | date-time | auto | When it was sent, set by the server |

One table only. The honeypot field is never stored.

## 2. Business rules

1. **All required but notes.** Every field must be filled except `notes`. An empty required field gets its own error next to the field.
2. **Email shape.** `requester_email` must look like an email address (text `@` text `.` text), checked on the server.
3. **Date is today or later.** `preferred_date` must be the **server's** today or later (interview, decision 3). Yesterday is rejected.
4. **Attendees 1–200.** Whole number only; 0, 201, 2.5 and text are rejected.
5. **Format is one of two values.** Only `In person` or `Online` are accepted; anything else is an error even if it arrives from a tampered request.
6. **All or nothing.** If any check fails, nothing is saved, the form shows errors next to the fields, and what was typed stays in the form.
7. **Thank you after saving.** After a successful save, redirect to `/thank-you` showing "Request received" plus a summary of organisation, topic, format, date and attendees — never the contact name or email (interview, decision 4).
8. **Honeypot guard.** A hidden field (visually hidden, no label, `autocomplete="off"`) must stay empty. If it has a value, save nothing and show no error — bots learn nothing (interview, decision 1).
9. **Server is the gate.** All rules 1–5 and 8 run in the server action when Send is clicked. Browser checks are a courtesy, never the real gate.
10. **Plain text always.** Anything typed is shown as text, never as HTML, on both screens.
11. **Simple errors.** Error messages say what to fix in plain words. A database failure shows one friendly message ("Something went wrong. Please try again.") with the form kept filled — no technical details.
12. **Team reads in Prisma Studio.** The app has no review screen. The optional team list at `/requests` (U8, Low) shows organisation, topic, format, date, attendees and created_at only — never names, emails or notes.

## 3. Technology

| Part | Choice | In plain words |
|------|--------|----------------|
| Pages & code behind them | Next.js + TypeScript | One tool for the two screens and the server code |
| Database | SQLite (one file) + Prisma | Holds every request; no server to install; Prisma writes all SQL |
| Styling | Tailwind CSS | Colours, spacing and layout written next to the markup |
| Form submit | Server action | Runs on Send: honeypot, checks, then save |
| Validation tests | Vitest | Runs the rules in section 2 as plain functions (`npm test`, AC-12) |

## 4. Screens (routes)

| Route | Who | What it shows | Status |
|-------|-----|---------------|--------|
| `/` | Anyone (public) | The request form and its errors | To do |
| `/thank-you` | Anyone (public) | "Request received", session summary, link to send another | To do |
| `/requests` | Anyone (public link; the team's simple view) | Simple list of saved requests, newest first: organisation, topic, format, date, attendees, sent-at. No names, emails or notes. | To do |

### `/` — Request form (match `design/ui-template.png`)

- **Header:** teal rounded logo with a shield-check, bold "Awareness Team", small grey "Request a session" beneath. Thin line below the header.
- **Left column:** large dark heading "Request an awareness session", grey intro "Tell us about your school or company and the topic you would like. We will get back to you." Below it, a mint card "WHAT HAPPENS NEXT" with three numbered teal circles: 1 You send the form — you see a thank you page; 2 We read it — the awareness team gets your request; 3 We run the session — we confirm the date with you by email.
- **Right column:** white rounded card titled "Session request", with "Fields marked * are required." (red asterisks).
  - Group label **ABOUT YOU** (teal, letter-spaced): Contact person * and Email * side by side (placeholders "e.g. Aisyah Rahman", "name@example.com"); School or company * full width ("e.g. Bright Future School").
  - Group label **THE SESSION**: Preferred topic * ("e.g. Phishing and email scams") with the five example topics as small grey helper text below it (interview, decision 2); Format * as two side-by-side radio cards, In person / Online, selected card tinted mint with a teal border; Preferred date * (date input) and Number of attendees * ("e.g. 25") side by side, with "A number from 1 to 200." under attendees; "Anything else we should know?" textarea marked Optional ("Short notes, for example the room or special needs.").
  - Divider, then teal "Send request" button with grey note "You will see a thank you page after you send." beside it.
- **Errors:** red message under the offending field, red field border; focus returns to the first error. A top message carries the honeypot or save failure.
- **Footer:** grey "Awareness Team · Questions? Contact the awareness team." — plain text, no link (interview, decision 5).
- Below the card, in the DOM but visually hidden: the honeypot field.

### `/thank-you` — Thank you

Same header, left intro shortened to "Thank you.", and a white card: "Request received" heading, a friendly sentence ("We will get back to you by email."), then the summary as label–value rows: Organisation, Topic, Format, Preferred date, Attendees. Then a link "Send another request" back to `/`. The summary shows the values that were just saved, reached by redirect. The URL must never carry an id or let someone guess another request's data — the exact mechanism is chosen at build time. Notes and contact details are not shown.

## 5. Where the code lives

| Folder / file | What's in it |
|---------------|--------------|
| `prisma/schema.prisma` | The `requests` model (SQLite) |
| `prisma/dev.db` | The database file — git-ignored |
| `.env` | `DATABASE_URL` for Prisma — git-ignored |
| `src/app/layout.tsx` | Shared header, footer, fonts |
| `src/app/page.tsx` | The form screen; renders fields and server-returned errors, keeps typed values |
| `src/app/thank-you/page.tsx` | The thank-you screen with the summary |
| `src/app/actions.ts` | Server action: honeypot check → validation → save → redirect |
| `src/lib/validation.ts` | Rules 1–5 as plain functions, used by the action and the tests |
| `src/lib/db.ts` | The one shared Prisma client (with the SQLite adapter), used by the action and the team list |
| `src/app/requests/page.tsx` | The simple team list (U8, Low) — newest first, no names, emails or notes |
| `src/components/` | Small pieces: labelled field, radio cards, error text, summary rows |
| `tests/validation.test.ts` | Automated checks for the rules (AC-12) |

## 6. Security (in plain words)

- There is no login, so nothing is authenticated — instead, **every field is re-checked in the server action** on Send, whatever the browser did.
- The honeypot check runs first on the server; filled honeypot saves nothing and reveals nothing.
- All database access goes through Prisma; no SQL is ever built from typed text.
- Typed text is rendered as plain text on both screens, so pasted HTML or scripts stay harmless text.
- Error messages are plain words; technical details never reach the screen.
- Saved requests (names, emails) appear only in Prisma Studio, never in the app.
- `.env` and the database file are git-ignored; only what the app shows is public.
- Keep packages up to date; add no package the form does not need.

## 7. Commands

| Command | What it does |
|---------|--------------|
| `npm install` | Install packages |
| `npx prisma migrate dev` | Create/update the `requests` table in the SQLite file |
| `npm run dev` | Start the app at http://localhost:3000 |
| `npm test` | Run the automated validation checks (AC-12) |
| `npx prisma studio` | View saved requests (the team's review screen) |

---

# Reference

## Reference A. Fixed lists

- **Format values (exact):** `In person`, `Online`
- **Example topics (helper text only, free text accepted):** Using AI safely · Phishing and email scams · Password and account safety · Protecting data and privacy · Safe use of social media
- **Thank-you summary fields:** Organisation, Topic, Format, Preferred date, Attendees
- **Field order on `/`:** Contact person, Email, School or company, Preferred topic, Format, Preferred date, Number of attendees, Anything else

## Reference B. Demo data

No demo accounts — the form is public. Use this one good request when testing:

| Field | Value |
|-------|-------|
| Contact person | Aisyah Rahman |
| Email | aisyah@example.com |
| School or company | Bright Future School |
| Preferred topic | Phishing and email scams |
| Format | In person |
| Preferred date | any date from server's today onward |
| Number of attendees | 25 |
| Anything else | Room with a projector, please. |

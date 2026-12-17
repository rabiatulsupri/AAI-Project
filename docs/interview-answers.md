# Interview answers — Awareness Session Request

Decisions taken on 2026-12-17 to fill the gaps in
`docs/design-document.docx` before writing the specs.
Source of truth for everything else: `docs/design-document.docx`
and `design/ui-template.png`.

## 1. Spam protection

**Q:** The form is public, so bots can find it and fill the database with
junk rows. Should we add any protection against spam submissions?

**A:** Hidden honeypot field. An extra invisible field that real users never
see; if a bot fills it in, the submission is silently rejected. No captcha,
no rate limiting, no extra setup.

## 2. Example topics display

**Q:** The doc lists five example topics shown "as a hint only". How should
they appear?

**A:** Helper text below the topic field — small grey text listing the five
examples (Using AI safely; Phishing and email scams; Password and account
safety; Protecting data and privacy; Safe use of social media), styled like
the "A number from 1 to 200" hint in the template. The placeholder keeps its
single example. People still type freely.

## 3. "Today or later" — whose today?

**Q:** The preferred date must be today or later. Whose "today" decides?

**A:** The server's date. The server compares the chosen date with its own
current date — one single rule for everyone, consistent with validating on
the server. The rare edge case (visitor in another timezone near midnight)
is accepted.

## 4. Thank-you page summary

**Q:** What should the summary on the thank-you page contain?

**A:** Session summary: organisation, topic, format, preferred date and
attendee count. Contact name and email are not echoed back. The page keeps
"Request received" and the link to send another request.

## 5. Footer contact line

**Q:** What should "Questions? Contact the awareness team." actually be?

**A:** Plain text for now, exactly as in the template. No email address is
invented or shown; it can become a mailto link later, spec first.

## 6. Automated testing

**Q:** How much automated testing is in scope?

**A:** Validation tests only. The validation rules (required fields, email
shape, date today-or-later, attendees 1–200, format is In person or Online)
are covered as plain-function checks. No browser or end-to-end tests.

## Assumptions (not asked — flagged for review)

- The thank-you screen is its own route (e.g. `/thank-you`) reached by
  redirect after a successful save; "send another request" links back to the
  form.
- If the database save fails, the form shows one simple, non-technical error
  message and keeps what was typed.
- Junk/spam rows, if any, are deleted by the team in Prisma Studio.

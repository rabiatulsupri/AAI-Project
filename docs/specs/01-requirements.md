# Awareness Session Request – Requirements

## 1. The problem

Schools and companies ask the awareness team for a session (for example on
phishing or safe AI use) by email or phone, and requests get lost. The team
has no single place where all requests live.

This module provides:

1. One public web form (no account, no login) for requesting a session.
2. Server-side checks on every field before anything is saved.
3. One database row per sent request, read by the team in Prisma Studio.
4. A thank-you page that confirms the request was received.

## 2. Who uses it (roles)

| Role | Home page | What they do |
|------|-----------|--------------|
| **Requester** | `/` | Opens the form, fills it in, clicks Send, sees the thank-you page. |
| **Awareness team** | Prisma Studio (outside the app) | Reads the saved requests. No review screen. |

## 3. User stories

- **U1. Send a request** *(High)*. As a requester, I can fill in my contact and session details and send them so that the team can arrange a session for my school or company.
- **U2. Fix mistakes easily** *(High)*. As a requester, I can see an error next to the wrong field, with what I typed kept in the form, so that I can fix it without retyping everything.
- **U3. Know it went through** *(High)*. As a requester, I can see a thank-you page with a summary of what I sent so that I know the request was received.
- **U4. All requests in one place** *(High)*. As an awareness team member, I can open the `requests` table in Prisma Studio and see every sent request so that nothing gets lost.
- **U5. Bot spam is blocked** *(Medium)*. As an awareness team member, junk submissions are silently rejected by a hidden honeypot field so that the table stays useful.
- **U6. Topic ideas** *(Medium)*. As a requester, I see the five example topics as helper text under the topic field so that I know what I could ask for.
- **U7. Validation checks are automated** *(Medium)*. As the developer, I can run the validation rules as automated checks so that a later change cannot silently break a rule.
- **U8. Simple request list** *(Low)*. As an awareness team member, I can see a simple list of saved requests in the app so that I can read them without Prisma Studio.

## 4. Acceptance checklist

| Status | ID | Check | How to test |
|--------|----|-------|-------------|
| To do | AC-01 | The form screen matches the design template, including the footer and the topic hints. | • Open http://localhost:3000<br>• Compare with `design/ui-template.png`: header, intro on the left, form in a white card on the right, teal "Send request" button<br>• Footer shows "Awareness Team · Questions? Contact the awareness team." as plain text, with no link<br>• Small grey text under Preferred topic lists the five example topics |
| To do | AC-02 | A valid request is saved and the thank-you page shows the summary. | • Fill: Contact person "Aisyah Rahman", Email "aisyah@example.com", School or company "Bright Future School", Preferred topic "Phishing and email scams", Format "In person", a future date, Attendees "25"<br>• Click Send request<br>• You should see "Request received" with organisation, topic, format, date and attendees — but not the contact name, the email or the notes |
| To do | AC-03 | Nothing is saved when a check fails, and typed text stays in the form. | • Empty Contact person, then Send → error next to that field, no thank-you page<br>• Open `npx prisma studio` → no new row in `requests`<br>• Your email, organisation and other entries are still in the form |
| To do | AC-04 | Email must look like an email address. | • Enter email "abc" and Send → error next to Email<br>• Change to "aisyah@example.com" → passes |
| To do | AC-05 | Preferred date must be the server's today or later. | • Pick yesterday and Send → error next to the date<br>• Pick today → passes |
| To do | AC-06 | Attendees must be a whole number from 1 to 200. | • Try 0, 201, 2.5 and "abc" → each shows an error next to the field<br>• Try 1 and 200 → both pass |
| To do | AC-07 | Checks run on the server, and only the two format values are accepted. | • Turn JavaScript off in the browser, empty a required field and Send → you still get the error and no saved row<br>• In devtools, change a Format radio's value to something else and Send → error next to Format, no saved row |
| To do | AC-08 | Send-another link works. | • On the thank-you page, open "Send another request"<br>• The empty form appears again at `/` |
| To do | AC-09 | Typed text is shown as plain text, never as HTML. | • Put `<script>alert(1)</script>` in Preferred topic and send<br>• The thank-you summary shows that exact text; no popup appears |
| To do | AC-10 | The honeypot field silently rejects bots. | • Make the hidden honeypot field visible in devtools, type into it and Send<br>• No new row appears in Prisma Studio |
| To do | AC-11 | The team can read a full saved request. | • In `npx prisma studio`, open `requests`<br>• The row shows name, email, organisation, topic, format, date, attendees, notes and created_at |
| To do | AC-12 | Automated validation checks pass. | • Run `npm test`<br>• Every check for required fields, email shape, date, attendees and format is green |

## 5. Not included (for now)

- Login, accounts or any other role.
- A review or approval screen, statuses, and editing a request after it is sent.
- Emails or notifications to anyone (including the team — they use Prisma Studio).
- File uploads.
- A fixed topic list or topic drop-down (topic stays free text, examples are hints only).
- Captcha or per-IP rate limiting (the honeypot is the only guard).
- Anything on `.env` or the database file appearing in Git — they stay out.

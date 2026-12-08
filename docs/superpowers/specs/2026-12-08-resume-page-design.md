# /resume — web resume with role lenses (design, 2026-12-08)

## Goal

One cohesive brand on /resume: **Dawūd Vermeulen — Technical Builder & Delivery Lead**, readable as a web page (fast, mobile, indexable), with three _lenses_ that foreground what a given hiring manager cares about. PDFs are delivered personally by email on request.

## Decisions (Dawūd, 2026-12-08)

- Web-page resume replaces the on-page PDF viewer.
- 3 lenses, from the supplied CVs: **Technical Program & Delivery** (default, from the TPM CV), **Full-Stack & Automation Engineering** (Full-Stack CV), **QA & Test Automation** (QA CV).
- All 5 supplied CVs (TPM, TPO, Solutions Architect, Full-Stack, QA) inform the page; plainer wording wins over inflated variants.
- PDFs by email: the visitor says what they're hiring for (intent) and why → Formspree notifies Dawūd → he decides which PDF fits and replies with it attached, using `docs/cv-request-reply.md` (links to WhatsApp +27606169909, phone, booking). No automated sending (no new service, no abuse vector).
- Facts: Tech Genius stack is PostgreSQL + Drizzle (CouchDB/PouchDB is past). GO2TECH Africa 2025 – present; MYinc 2026 – present.
- Public PDFs are optional: if `RESUME_ROLES` has an entry whose slug matches a lens, a Download button appears for that lens.

## Content rules

- Only text from Dawūd's supplied CVs/copy. Confirmed 2026-12-08: cycle-time/bug-leakage reduction is 40%; cleanup scripts replace ~8 min/user manual work with ~20 min batch runs of 70–100 users (Azure DB): 9h20–13h20 → 20 min, >95%.
- No referees' details on the site ("References available on request"), no banned references, only Dawūd's own email/phone.

## Page structure

1. Header: name, identity line, lens title, location/availability, links (GitHub, LinkedIn, Projects).
2. Lens selector: buttons with `aria-pressed`, synced to `?lens=` (unknown → default).
3. Lens view: summary, capabilities, experience, certifications, "References available on request".
4. "Get this CV as a PDF" form: name, email, company (optional), POPIA consent, honeypot; lens = current tab. Errors derived from values (no stale messages). On failure: prefilled mailto fallback.

## Tests

Unit: lens data complete; no banned terms, other emails or other phone numbers. E2E: default lens, switching (URL + content), form validation, success, failure fallback, no overflow at 320, both themes.

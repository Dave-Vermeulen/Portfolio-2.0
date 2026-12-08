# Site-wide alignment — design

**Branch:** `refactor/site-alignment` · **Date:** 2026-12-08 · **Status:** approved direction (Dawūd: "the update is site wide, the whole code base must be improved")

## Goal

Every page tells the same story with the same facts, each fact is written once, and the code is DRY and secure. This is also the clean data that v4 (new repo) will port.

## Confirmed facts (Dawūd, 2026-12-08)

- Identity: **Technical Builder & Delivery Lead**, Cape Town; on-site, hybrid & remote (SAST).
- Tech Genius: June 2025 – Present; PostgreSQL + Drizzle (CouchDB/PouchDB is past work, not Tech Genius).
- GO2TECH Africa 2025 – Present; MYinc 2026 – Present.
- Playwright/TestRail release verification cut bug leakage and deployment cycle time by **40%**.
- Azure DB cleanup scripts: manual ≈ 8 min/user; runs cover 70–100 users (≈ 9h20 – 13h20); script ≈ 20 min per run → **over 95% faster**.
- Contact: one email, one mobile (+27 60 616 9909, also WhatsApp), Cal.com `dawud-vermeulen/letsgetcoffee`.

## Design

### 1. Single sources of truth (`src/data/`)

| File            | Owns                                                                                                                                                          | Read by                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `identity.js`   | name, headline, location, availability, eligibility, `LINKS` (GitHub, LinkedIn, email, phone, WhatsApp, Cal), URL helpers (`waLink`, `calLink`, `mailtoLink`) | Navbar, Footer, Home, Contact, Resume, Services, CV/quote forms, SEO |
| `experience.js` | each job once: org(s), period, location, facts/metrics                                                                                                        | About timeline, all resume lenses                                    |
| `profile.js`    | page copy only (intros, how I work, highlights) — references facts, doesn't restate dates                                                                     | Home, About                                                          |

`contact.js` folds into `identity.js`. Resume lenses keep their own role titles and bullet wording (different emphasis is the point), but org/period/location come from `experience.js`.

### 2. Copy pass (every page)

Home, About, Projects (light touch until projects are reworked), Services, Contact, 404, `seo.js`, `index.html` meta + JSON-LD `Person`. Same headline everywhere; confirmed metrics used where relevant; no claim repeated in adjacent sections.

### 3. Code pass

- Shared form primitives (field, error text, honeypot, consent, derived validation) for the CV request and quote forms.
- Shared link/button styles; remove dead code and unused CSS.

### 4. Security pass

- One validation module for all form input; length caps everywhere.
- Every `target="_blank"` has `rel="noopener noreferrer"`.
- Re-check CSP/headers in `vercel.json`; `npm audit` 0 in prod deps.

### 5. Guard tests

- No hard-coded profile URLs, emails or phone numbers outside `identity.js`.
- Timeline and resume periods equal `experience.js`.
- Headline identical across identity, SEO, `index.html` and JSON-LD.
- Existing banned-reference and no-PDF tests stay.

## Out of scope

Projects content rework (Dawūd is reworking projects), blog, v4 migration.

## Done when

All §7 gates pass; screenshots of every page at 320/375/1280 in both themes reviewed; committed, pushed, local = remote.

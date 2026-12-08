# Dawūd Vermeulen Portfolio v4 — Master Architecture, UX, SEO & Multi-Agent Execution Plan

> **Status:** Direction for v4, supplied by Dawūd on 2026-12-08. Approved as the target, **not yet scheduled**.
> **Staging decision (2026-12-08):** v4 is built in a **new GitHub repo** (no fork history), and the move is staged for later. Until then, only stack-agnostic work happens in `Portfolio-2.0` (avatar fix, link clean-up, content moved into data files, pricing data). The Astro rebuild itself does **not** start in this repo.
> **Done already (in `Portfolio-2.0`, branch `fix/avatar-beard-equalsto`):** avatar upper-lip fix (moustache overlay path, colours unchanged) and all 3 `equalsto.me` references removed. See Phase 0 step 1 below.

> **Owner:** Dawūd Vermeulen (`github.com/Dave-Vermeulen`)
> **Location / Availability:** Cape Town, South Africa · Hybrid / Remote (SAST / UTC+2)
> **Mission:** Rebuild the portfolio into a high-converting, SEO-optimized career & revenue engine that sells Dawūd Vermeulen across his 4 core roles (**Full-Stack Product Engineer**, **Solutions Architect**, **Technical Product Owner**, **QA Automation Lead**) and converts visitors into booked calls and paid engagements.

---

## 1. Candidate Positioning & Proof Points (Extracted from Verified CVs)

All copy, case studies, metadata, and CTAs across the site must anchor on Dawūd's real, verifiable metrics:

- **Roles & Target Keywords:**
  - **Full-Stack Product Engineer:** TypeScript, Next.js, React, Node.js, PostgreSQL, Drizzle ORM, Zod, TanStack, Turborepo, RBAC.
  - **Solutions Architect:** Multi-tenant SaaS, payment & logistics integrations, compliance/audit trails, AWS Certified Cloud Practitioner, GCP, Docker.
  - **Technical Product Owner:** Product discovery, roadmap prioritization, Agile/Scrum, regulatory compliance, release quality gates.
  - **QA Engineer / QA Automation Lead:** Playwright (E2E), Vitest, Jest, TestRail, CI/CD release verification.
- **Flagship Metrics to Surface in Hero, About, Projects & Services:**
  - **R1,000,000+ GMV in 3 days** at **100% order fulfillment rate** (`BhaiOnline` e-commerce & logistics platform, MYinc & GO2TECH Africa).
  - **60%+ reduction** in bug leakage and deployment cycle times via **60+ automated Playwright E2E suites** & TestRail (`Tech Genius`, promoted from QA Engineer to Full-Stack Engineer within **7 months**).
  - **2–3 hours/week saved** per sprint via Python database cleanup automation (`Tech Genius`).
  - **105 active users** in early rollout of **GO2HR** automated HR SaaS platform (MYinc & GO2TECH Africa).
  - **70% reduction** in manual data entry friction across **33 international entities** using Python, NumPy & Excel VBA (`Medici Energy`).
  - **45 min → < 5 min** workstation provisioning via PowerShell automation (`Pixel Faerie`).
  - **Dispensary ERP & Compliance Platform:** POS, restricted inventory, CRM, shift bookkeeping, digitized member verification, immutable audit trails.
  - **Additional Builds & Recognition:** `QuranBook.com` QA & launch readiness, `Sureco Trading` (Runner-Up, 2024 Astron Energy Startup Pitch), `SUN Party` (`sunparty.co.za`), `The Blossoms Collective` (`SeedsToSystems` + POPIA compliance).
  - **Credentials & Community:** AWS Certified Cloud Practitioner, CodeYourFuture (London, UK), Oracle Certified Associate (OCA) Java SE 8 Training, N6 National Diploma in Mechanical Engineering (College of Cape Town), **UmmahCode Initiative** (Cape Town community tech mentorship).

> **Privacy Rule for Public HTML:** Keep the 4 role PDFs downloadable on `/resume`, but **do not** expose 3rd-party reference phone numbers/emails or raw personal phone numbers in public HTML/JSON-LD. Route public enquiries through the booking/quote flow and Formspree/API.

---

## 2. Target Architecture: Astro 5 + React 19 Islands (Vercel)

Rebuild in a clean repository (or orphan `v4` branch) using **Astro 5** with **React 19** interactive islands, deployed to **Vercel**.

### Runtime & Routing Map

```text
src/
├── content/                  # Astro Content Collections (Zod-validated)
│   ├── config.ts             # Schemas for blog, projects, services
│   ├── blog/                 # MDX posts (SEO + revenue funnel)
│   └── projects/             # Case studies (BhaiOnline, GO2HR, Dispensary ERP, Medici, etc.)
├── data/
│   ├── pricing.ts            # R299/hr special, R450/hr standard, vatRate flag, service packages
│   ├── resumes.ts            # 4 role CVs (?role=slug mapping + clean download filenames)
│   ├── profile.ts            # Timeline, testimonials, credentials, techstack, social links
│   └── seo.ts                # Site-wide SEO defaults, canonical base, JSON-LD builders
├── lib/
│   └── estimator/            # Ported & unit-tested calculation engine from local `go2tech` repo
├── styles/
│   ├── tokens.css            # A+C Design System tokens (Dark default + Light theme)
│   └── global.css            # Reset, skip-link, focus-visible rings, @media print quote sheet
├── layouts/
│   └── BaseLayout.astro      # Dynamic <head>, per-route SEO/OG/JSON-LD, Stars, Navbar, Footer, View Transitions
├── components/
│   ├── ui/                   # Shared Astro/React primitives (Button, Card, Badge, SectionHeader)
│   ├── Stars.astro           # Pure-CSS 3-layer starfield (prefers-reduced-motion aware)
│   ├── ThemeToggle.tsx       # React island (localStorage 'dv-theme')
│   ├── HeroRoleLens.tsx      # Signature interactive hero role switcher
│   ├── ResumeViewer.tsx      # React island (lazy react-pdf v9 + self-hosted pdf.worker.min.mjs)
│   ├── Estimator/            # React island (ported go2tech calculator + Print PDF + API + Cal.com)
│   └── Booking/              # Lead form (Formspree) -> Cal.com embed
└── pages/
    ├── index.astro           # / (Signature Hero, Role Lens, Proof Metrics, Featured Work, CTA)
    ├── about.astro           # /about (Narrative, Timeline, Techstack, Credentials, GitHub heatmap, Testimonials)
    ├── projects.astro        # /projects (Case studies with metrics & go2tech demos)
    ├── services.astro        # /services (4 packaged offerings + ZAR Quote Estimator)
    ├── resume.astro          # /resume (?role=full-stack|solutions-architect|product-owner|qa-engineer)
    ├── blog/
    │   ├── index.astro       # /blog (Tag filtering, search/filter, conversion CTA)
    │   └── [slug].astro      # /blog/[slug] (MDX post, TOC, reading time, inline Service/Call CTA)
    ├── contact.astro         # /contact (Channels + 2-step Formspree -> Cal.com booking)
    ├── rss.xml.ts            # /rss.xml
    ├── og/[...route].png.ts  # Dynamic per-route OG image generator (satori / @vercel/og)
    └── api/
        └── quote.ts          # Vercel Serverless endpoint (validates Zod, emails lead via Resend)
```

### Non-Negotiable Carry-Overs

1. **Pure-CSS Starfield:** 3-layer drifting starfield in dark mode, `prefers-reduced-motion` aware.
2. **Avatar (`avatar.svg`):** ✅ Upper-lip/moustache gap fixed (moustache overlay path in the beard colour `#060604`), **all existing hex colour values unchanged**. Carry the fixed file over as-is.
3. **Kill `equalsto.me`:** ✅ All 3 legacy references removed (`BlogCard`, `projects`, `index.html` JSON-LD).
4. **In-Browser Resume Viewer:** All 4 role PDFs (`Full-Stack Product Engineer`, `Solutions Architect`, `Technical Product Owner`, `QA Engineer`), multi-page rendering, `?role=<slug>` URL sync, `aria-pressed` role picker, and clean download filenames (`Dawud Vermeulen - <Role>.pdf`).
5. **Accessibility & Responsiveness:** Skip-link, `:focus-visible` rings, WCAG AA contrast in both themes, `320px+` mobile support, `@axe-core/playwright` zero critical/serious violations.
6. **Security (`vercel.json`):** Strict CSP (updated to allow Cal.com iframe, Vercel Analytics/SpeedInsights, `/api/quote`, and self-hosted fonts), HSTS preload, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Permissions-Policy`.

---

## 3. UI/UX Design System: "Deep-Space Editorial × Warm SA Craft" (A + C)

- **Palette (`src/styles/tokens.css`):**
  - **Dark Theme (Default):** Cosmic obsidian `#090b12` bg, midnight slate `#111524` surface, `#181d30` elevated surface, warm sandstone `#f4efe6` primary text, `#a8a29e` secondary text, **terracotta/amber `#e07a5f` / `#f2a65a` primary CTA**, subtle indigo `#6366f1` ambient accent, `1px solid rgba(244, 239, 230, 0.1)` hairline borders.
  - **Light Theme:** Warm alabaster `#faf7f2` bg, crisp bone `#ffffff` surface, deep charcoal `#18181b` primary text, `#52525b` secondary text, burnt sienna `#c2593f` primary CTA, hairline borders `rgba(24, 24, 27, 0.12)`.
- **Typography (Self-hosted via `@fontsource`):**
  - **Display:** `Instrument Serif` (or `Fraunces`) for hero titles and editorial section headers.
  - **Body:** `Plus Jakarta Sans` (replaces Raleway).
  - **Mono:** `JetBrains Mono` for `ZAR` prices, metrics, role slugs, tech tags, and quote IDs.
- **Signature UX Moments:**
  - **Interactive Hero Role Lens:** Visitors click between _Full-Stack Engineer_, _Solutions Architect_, _Product Owner_, and _QA Lead_—dynamically updating the hero value proposition, top proof metric, and primary CTA (`/resume?role=...` or `/services`).
  - **Asymmetric Bento Layouts:** Replace uniform card grids with editorial asymmetric grids, subtle hover border-glows, and Astro View Transitions (gated by `prefers-reduced-motion: reduce`).

---

## 4. Site-Wide SEO & Conversion Strategy

SEO applies to **every route**, not just `/blog`:

- **Unique Per-Route Meta:** Every page (`/`, `/about`, `/projects`, `/services`, `/resume`, `/blog`, `/blog/[slug]`, `/contact`) generates a unique `<title>`, `<meta name="description">`, canonical URL, and dynamic Open Graph image (`/og/...png`).
- **Structured Data (`JSON-LD`):**
  - Global `Person` + `WebSite` schema (with Dawūd's verified roles, Cape Town / Remote SA location, GitHub, and skills—no dead `equalsto.me` links).
  - `Service` + `Offer` schema on `/services` (with `priceCurrency: "ZAR"`).
  - `BlogPosting` + `BreadcrumbList` on `/blog/[slug]`.
- **Technical SEO:** `@astrojs/sitemap` (`/sitemap-index.xml`), `robots.txt`, semantic `<main>/<article>/<nav>` landmarks, WebP/AVIF optimized images (`sharp`), and Lighthouse target **≥ 95** across Performance, Accessibility, Best Practices, and SEO (LCP < 2.0s, CLS = 0).
- **Revenue Conversion Loops:** Every blog post, project case study, and resume view includes a contextual CTA routing visitors to `/services#estimator` or `/contact` (Cal.com).

---

## 5. Packaged Services, ZAR Pricing & `go2tech` Reuse

Anchor pricing in `src/data/pricing.ts` formatted with `Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 })`:

- **Special / Launch Rate:** `R299/hr`
- **Standard Rate:** `R450/hr`
- **VAT Config:** `vatRate: 0.15`, `vatRegistered: false` (toggleable flag; clearly labels estimates as non-binding and excl./incl. VAT per config).

### 4 Core Offerings on `/services`

1. **Rapid Launch Website / Landing Page** _(Starter scope @ R299/hr)_ — High-speed Astro/React marketing site, full technical SEO, and lead capture.
2. **Full-Stack Web App / MVP Build** _(Scoped sprint @ R299–R450/hr)_ — End-to-end TypeScript/Next.js/PostgreSQL/RBAC product build with `go2tech` live demo showcases.
3. **Architecture, Performance & QA Automation Audit** _(Fixed audit or R450/hr)_ — Playwright E2E suite setup, TestRail/CI quality gates, Lighthouse & WCAG AA hardening.
4. **Technical Product & Operations Support** _(Retainer / R299–R450/hr)_ — Product discovery, technical specs, workflow automation (Python/PowerShell/SQL), and operational/delivery systems coordination.

### `go2tech` Local Repo Extraction Protocol

- **Do NOT rewrite the estimator from scratch.** Inspect the local `go2tech` project directory first.
- Extract the pricing/calculation formulas into `src/lib/estimator/engine.ts` with strict TypeScript types and Zod input validation.
- Port/embed the `go2tech` product demos cleanly into `/projects` and `/services`.
- Wire the Estimator output to:
  1. **Print-to-PDF Quote Sheet** (`@media print` stylesheet with Quote Reference ID, itemized ZAR breakdown, rate tier, validity window, and estimate disclaimer).
  2. **Lead Capture (`POST /api/quote`)** — sends formatted quote summary to Dawūd (via Resend) + confirmation to client.
  3. **Cal.com Calendar Sync** — redirects/opens Cal.com embed pre-populated with `?notes=Quote%20ID:%20...%20|%20Estimate:%20R...`.

---

## 6. Multi-Agent Execution Roadmap & Workstream Split

### Phase 0 & 1 — Lead Agent (Sequential Contract Lock)

**Branch:** `feat/v4-foundation`

1. ✅ Fix `avatar.svg` (moustache alignment, hex colours locked) and remove all 3 `equalsto.me` references. _(Done in `Portfolio-2.0`.)_
2. Initialize Astro 5 + React 19 + `@astrojs/vercel` + `@astrojs/mdx` + `@astrojs/sitemap` + `react-pdf`.
3. Configure **ESLint 9** (flat config, 0 warnings), **Prettier**, **Husky + lint-staged**, **Vitest**, and **Playwright + `@axe-core/playwright`**.
4. Create `.github/workflows/ci.yml` running `lint`, `typecheck`, `test`, and `build` on every PR.
5. Lock `src/styles/tokens.css`, `src/content/config.ts`, `src/data/pricing.ts`, `src/data/seo.ts`, and base `src/components/ui/*` primitives.

### Phase 2–4 — Parallel Agent Worktrees (Run After `feat/v4-foundation` Merges)

| Agent                                           | Branch                    | Owned Paths                                                                                                                                                                                                                      | Deliverables                                                                                                                                                                                                                                                                      |
| :---------------------------------------------- | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Agent A: Shell & Core Pages**                 | `feat/core-pages`         | `src/layouts/`, `src/components/ui/`, `src/components/Stars.astro`, `src/components/HeroRoleLens.tsx`, `src/pages/index.astro`, `about.astro`, `projects.astro`, `contact.astro`, `src/data/profile.ts`, `src/content/projects/` | Implement `BaseLayout` with per-route SEO/JSON-LD, A+C starfield, View Transitions, Hero Role Lens, About (extracting Timeline, Testimonials, Techstack, Credentials out of JSX), Projects (BhaiOnline, GO2HR, Dispensary ERP, Medici, etc.), and Contact (Formspree -> Cal.com). |
| **Agent B: SEO Blog Engine**                    | `feat/blog-mdx`           | `src/content/blog/`, `src/pages/blog/`, `src/pages/rss.xml.ts`, `src/pages/og/`                                                                                                                                                  | Build MDX blog with tag filtering, reading time, TOC, `BlogPosting` JSON-LD, dynamic OG image endpoint (`/og/[...route].png.ts`), RSS feed, inline conversion CTAs, and 2–3 SEO starter posts aligned with Dawūd's 4 roles.                                                       |
| **Agent C: `go2tech` Services & ZAR Estimator** | `feat/services-estimator` | `src/data/pricing.ts`, `src/lib/estimator/`, `src/components/Estimator/`, `src/pages/services.astro`, `src/pages/api/quote.ts`                                                                                                   | Inspect local `go2tech` repo; extract estimator math into `engine.ts` + Vitest tests; embed `go2tech` demos; build `/services` with 4 offerings + ZAR estimator island + `@media print` PDF quote + `/api/quote` + Cal.com pre-filled sync.                                       |
| **Agent D: Resume Island & QA Suite**           | `feat/resume-and-qa`      | `src/components/Resume/`, `src/pages/resume.astro`, `src/data/resumes.ts`, `tests/`                                                                                                                                              | Port `/resume?role=` multi-page `react-pdf` island + self-hosted worker + clean downloads; write Vitest unit tests (estimator, schemas, SEO helpers) and Playwright E2E + Axe a11y tests at `375px` and `1440px` in both dark & light themes.                                     |

### Phase 5 — Launch Hardening (Lead Agent)

**Branch:** `chore/launch-qa`

1. Merge A–D, resolve any integration touchpoints.
2. Audit `vercel.json` security headers (CSP for Cal.com, Vercel Analytics/SpeedInsights, `/api/quote`, self-hosted fonts).
3. Run full `npm run lint && npm run typecheck && npm run test && npm run build`, Playwright E2E + Axe, and Lighthouse audit (target **≥ 95** on all 4 metrics, mobile & desktop).
4. Cut over production deployment on Vercel.

---

## 7. Mandatory Definition of Done (Every Agent PR)

Before any agent marks a task complete:

- [ ] `npm run lint` passes with **0 warnings**.
- [ ] `npm run typecheck` & `npm run build` succeed cleanly.
- [ ] `npm run test` (Vitest) passes.
- [ ] Playwright smoke + `@axe-core/playwright` passes at `375px` and `1440px` in **both dark and light themes**.
- [ ] Every page has unique `<title>`, `<meta description>`, OG image, and zero `equalsto.me` or placeholder text.
- [ ] `avatar.svg` hex colors are untouched.

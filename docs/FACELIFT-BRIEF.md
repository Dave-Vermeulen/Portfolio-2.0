# 🎨 Facelift Brief — Architecture, Current Design & Scope (TEMP)

> **Status:** Temporary working doc · 2026-12-08 · branch `feat/resume-roles-arch-report`
> **Purpose:** One page for Dawūd to review and mark up before we write specs and plans.
> **Superseded by:** `docs/superpowers/specs/2026-12-08-v4-master-plan.md` (decisions in §6 below are mostly answered there).
> **Deep dive:** `docs/ARCHITECTURE-REPORT.md` (dependencies, runtime calls, build details).
> Delete this file once the specs in `docs/superpowers/specs/` replace it.

---

## 1. ⚡ TL;DR

- 🧱 **What it is:** a static React 18 + Vite 5 SPA on Vercel. No backend, no database, no tests.
- 🎨 **Design today:** dark indigo/lavender "space" theme, CSS starfield, Raleway, cards on dark surfaces, light theme toggle.
- 📜 **Origin:** forked in 2019 from another developer's template. v3 moved it to Vite + CSS Modules, but the structure is still theirs.
- 🚀 **The facelift:** new palette and design, motion everywhere, a native blog, a Services page with a ZAR quote estimator, resume polish, an avatar beard fix, and a security and ownership clean-up.
- 🟡 **Biggest decision first:** rebuild in a new repo or refactor here (§6, Q1). Several features depend on it.

---

## 2. 🧱 Architecture (summary)

```text
index.html (SEO meta, JSON-LD, theme-init script)
 └─ main.jsx → ErrorBoundary → App.jsx → BrowserRouter
     ├─ skip-link · <Stars/> · <Navbar/> · <ScrollToTop/>
     ├─ <main> routes:  /  (eager) · /about · /project · /resume?role= · /contact · *  (lazy)
     ├─ <Footer/>
     └─ Vercel Analytics + Speed Insights
```

| Layer   | Today                                                                                             |
| ------- | ------------------------------------------------------------------------------------------------- |
| UI      | React 18, CSS Modules, design tokens in `src/styles/tokens.css`                                   |
| Routing | react-router-dom v6, client-side only. Every route shares one `<title>` and one OG image          |
| Content | `src/data/` (projects, resumes) ✅ · timeline, testimonials, tech icons, contact ⚠️ inline in JSX |
| Forms   | Contact → Formspree POST → Cal.com embed (two-step booking)                                       |
| Resume  | react-pdf v9 viewer + self-hosted worker, 4 role PDFs, `?role=` picker                            |
| Hosting | Vercel static, SPA rewrite, strict CSP + HSTS in `vercel.json`                                    |
| Quality | ESLint 8 (EOL) · Prettier · Husky. ❌ No tests · ❌ No CI                                         |
| Weight  | 11 runtime deps · ~3.4k LOC. Heaviest chunks: react-pdf, react-github-calendar                    |

### ⚠️ Architectural limits that affect the facelift

1. **SEO:** blog posts and services need their own titles, OG images and prerendered HTML. A pure SPA can't do that → need SSG/prerender.
2. **No content pipeline:** a blog needs Markdown/MDX support.
3. **No backend:** a quote estimator that **saves** leads or **emails** quotes needs serverless functions (Vercel) or a form service. A quote that is only calculated and exported in the browser works without one.
4. **No tests:** "test what we build" means adding a test runner (Vitest + Playwright proposed). That's new deps → needs your OK.

---

## 3. 🎨 Current Design (what we're replacing)

| Element    | Today                                                                                              |
| ---------- | -------------------------------------------------------------------------------------------------- |
| Palette    | "Palette A": bg `#0a0f1a`, surface `#111827`, primary `#473bf0`, mid `#6665dd`, lavender `#9b9ece` |
| Themes     | Dark (default) + light, toggled via `ThemeToggle`, saved in localStorage                           |
| Type       | Raleway 400–700 only. No display or mono face, so the type scale is fairly flat                    |
| Background | ⭐ Pure-CSS starfield, three drifting layers, respects reduced motion                              |
| Motion     | Typewriter hero, mouse-tilt avatar, hover lifts. No page transitions or scroll reveals             |
| Layout     | Centered single column, card grids (projects, credentials, testimonials)                           |
| Avatar     | `avatar.svg`: DiceBear "avataaars" portrait, post-processed (royal-blue hoodie, bald, black beard) |
| A11y       | Skip-link, focus rings, reduced motion, AA contrast in both themes ✅                              |

**Honest read:** clean and accessible, but it still looks like a template. Every section uses the same card, motion is sparse, there's no strong typographic voice, and it has no signature moment.

---

## 4. 📦 Scope — What You Asked For

| #   | Item                         | What it means                                                                                            | Effort |
| --- | ---------------------------- | -------------------------------------------------------------------------------------------------------- | ------ |
| 1   | 🎨 New design + palette      | New tokens (both themes), type system, layout language, component restyle                                | L      |
| 2   | ✨ Animations                | Page transitions, scroll reveals, micro-interactions, hero moment. All gated by `prefers-reduced-motion` | M      |
| 3   | 🧹 Kill `equalsto.me`        | 3 refs: `Home/BlogCard.jsx`, `data/projects.js:52`, `index.html:149` (JSON-LD)                           | S      |
| 4   | ✍️ Native blog               | `/blog`, `/blog/:slug`, Markdown posts in repo, tags, RSS, per-post meta                                 | M      |
| 5   | 🛒 Services page             | `/services`: products + services for sale, capabilities list                                             | M      |
| 6   | 🧮 Quote estimator (ZAR)     | User describes the problem → use case captured → estimate in **R** → export (PDF)                        | L      |
| 7   | 📄 Resumes                   | Role resumes are done ✅. You said you'd go over remaining changes again                                 | ?      |
| 8   | 🧔 Avatar beard fix          | Beard doesn't sit right; top lip shows below the moustache. Fix shapes, **colours unchanged** 🔒         | S      |
| 9   | 🔒 Security + "make it ours" | Strip template leftovers, data-out-of-JSX, ESLint 9, dep audit, CSP review, tests + CI                   | M–L    |

### 🔍 Findings worth knowing

- ✍️ **"Reintroduce the built-in blog":** git history shows **no native blog was ever built**. The old "Blogs" nav item linked out to an external site. So this is a **new build**, not a restore.
- 🧔 **Avatar:** `avatar.svg` is generated by `scripts/generate-avatar.mjs` (DiceBear) and then patched by `shift-mouth.mjs` / `tint-skin.mjs`. The lip gap is probably from `shift-mouth` moving the mouth without moving the moustache. Fix: adjust the paths (or the script), keep every hex value.
- 🎯 **"Better than YouTube/NASA":** in practice that means a clear visual hierarchy, a signature hero, fast loads (LCP < 2s), motion that has a purpose, and zero layout jank. All of it is measurable with Lighthouse, so we'll set targets.

---

## 5. 🧮 Services + Estimator — Proposed Shape (for discussion)

```text
/services
 ├─ Hero: what I do, for whom
 ├─ Offerings (data: src/data/services.js)
 │    ├─ Products  (fixed price, e.g. "Landing page — R x xxx")
 │    └─ Services  (removals, stock deliveries, sensitive deliveries, dev, QA, consulting…)
 ├─ Capabilities / skills strip
 └─ Estimator (multi-step)
      1. Pick a category      → 2. Describe the problem (free text + guided questions)
      3. Size / urgency / extras → 4. Estimate range in ZAR (incl./excl. VAT 15%)
      5. Export PDF quote · "Send to Dawūd" (lead capture) · Book a call (Cal.com)
```

- 💰 Pricing rules live in **data** (base rate + multipliers), not code, so you can change prices without a developer.
- 🇿🇦 ZAR formatting via `Intl.NumberFormat('en-ZA', { currency: 'ZAR' })`. Show it as an **estimate**, not a binding quote.
- 📄 PDF export: the browser's print-to-PDF with a print stylesheet (no new dep) **or** a small PDF lib (new dep → ask).

---

## 6. ❓ Decisions I Need From You (one at a time, recommended first)

1. **Rebuild vs refactor?** → 🟢 _Recommend:_ new repo, **Astro** (static by default, so we get SEO, MDX and per-page meta) with React islands for the interactive parts (resume viewer, estimator, booking). Alternative: stay on Vite + add a prerender plugin.
2. **Visual direction?** I'll bring 2–3 mood options (e.g. "Deep-space editorial", "Swiss-minimal light", "Warm SA earth tones"). Keep the starfield?
3. **Services & prices:** your real list of products and services, starting prices, and whether VAT applies (are you VAT-registered?).
4. **Estimator output:** only export in the browser, or also **email/store** the lead? (Storing needs a serverless function + an email service.)
5. **Blog format:** Markdown files in the repo (default)? Do any old posts need migrating?
6. **Resumes:** what's still outstanding?
7. **New deps OK?** Test runner (Vitest + Playwright), an animation lib (Motion, or CSS-only?), an MDX/Markdown pipeline.

---

## 7. 🚀 Proposed Working Flow

1. You answer §6 → I write **specs** (`docs/superpowers/specs/`) and **plans** (`docs/superpowers/plans/`).
2. You create the branch/PR → I build on it, in small, reviewable slices.
3. Each slice: tests + `lint` + `prettier --check` + `build` + manual check at 375px and desktop, both themes.
4. I hand you **PR title + description** (summary, before/after, test evidence). You review and commit/push.

**Suggested slice order:** 🧹 equalsto.me + 🧔 beard (quick wins) → 🔒 foundation (tests, CI, ESLint 9, data extraction) → 🎨 design system + ✨ motion → ✍️ blog → 🛒 services + 🧮 estimator.

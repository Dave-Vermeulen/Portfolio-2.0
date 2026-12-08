# CLAUDE.md — Dawūd Vermeulen Portfolio (v4 in progress)

> **Mission:** A personal site that gets Dawūd hired or booked — role-specific resumes, real projects, a blog, and a services offering.
> **Stack (today):** React 18 + Vite 5 + CSS Modules + react-router-dom v6 , deployed on Vercel.
> **Core principle:** Craft that converts. Zero bloat. Content lives in data files, not JSX.

---

## 0. 🔒 Prime Directives (Non-Negotiable)

1. **Specs before code.** Big changes get a spec in `docs/superpowers/specs/` and a plan in `docs/superpowers/plans/` first. If code and a spec conflict, stop and ask.
2. **No over-engineering.** No state libraries, CSS frameworks, or UI kits. Don't reintroduce `react-bootstrap`, `bootstrap`, `react-tsparticles`, `axios`, `@react-pdf/renderer`. Ask before adding _any_ new dependency.
3. **Content = data.** Projects, resumes, services, credentials, blog posts live in `src/data/` (or `src/content/`) as typed arrays/files. Components only render them.
4. **Tokens only.** Every color comes from `src/styles/tokens.css`. No hex values or inline `style={{ color }}` in components.
5. **Mobile-first + a11y.** Design at **320–375px first**. Keep skip-link, visible focus rings, `prefers-reduced-motion`, and WCAG AA contrast in **both** themes.
6. **No secrets or private data in the repo.** Env vars go in `.env.local` (git-ignored). Public contact details are intentional; nothing else personal gets added without asking.
7. **Never claim done without proof.** Run the quality gates (§7) and show the output before saying something works.
8. **Commit + push, then report.** When a branch is ready: stage all, commit (Husky runs), push, and confirm local = remote — _before_ giving PR content or saying it is ready. Never push to `master`; never merge PRs (user opens/merges).

---

## 0.5 🎯 Locked Approach (agreed 2026-12-08)

**Goal:** grow Dawūd Vermeulen's career and revenue — show skills, win roles, sell services. Every change is judged against that.

| Bar                 | Standard                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🧹 Clean code       | ESLint 0 warnings + Prettier clean, enforced by Husky **and** CI on every PR. Small focused branches; delete merged ones.                         |
| 🧪 Test as we build | Every feature ships with tests: Vitest for logic, Playwright for flows. CI blocks merges on red.                                                  |
| 🔒 Secure           | `npm audit` 0 high/critical in prod deps, strict CSP + headers in `vercel.json`, no secrets in repo, validate all input, honeypot forms.          |
| ⚡ Lighthouse       | **100** on Performance, Accessibility, Best Practices and SEO — mobile and desktop. Measure, don't guess.                                         |
| 🔍 Discoverable     | Every page: unique title + description + canonical + OG; JSON-LD `Person` with roles, skills, work history, links; sitemap + robots kept current. |
| 🤝 Way of working   | Progressive and pragmatic: smallest useful step, verify, learn, improve. No invented claims in copy.                                              |

## 1. 🧭 Roadmap — Active Workstreams

| #   | Workstream                 | Status     | Notes                                                                                                                              |
| --- | -------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 🎨 **Design refresh**      | Planned    | "Deep-Space Editorial × Warm SA Craft" — see v4 master plan §3. Starfield preserved.                                               |
| 2   | 🧹 **Refactor / rebuild**  | Decided ✅ | v4 = **new repo**, staged later. Plan: `docs/superpowers/specs/2026-12-08-v4-master-plan.md`. No large rewrites here.              |
| 3   | 📄 **Resume page**         | Rework 🟡  | One public CV (Technical Program Manager) pending a re-export without referees' contacts; meanwhile /resume shows "request my CV". |
| 4   | 🚀 **Projects overhaul**   | Planned    | Replace the existing `PROJECTS` entries with new work.                                                                             |
| 5   | ✍️ **Blog reintroduced**   | Planned    | Native blog on this site. **Remove every `equalsto.me` link — the site is dead.**                                                  |
| 6   | 📦 **Services page**       | Live ✅    | Pricing final (R450/hr; R299/hr first-project discount line). Prices show only once an item is added to the estimate.              |
| 7   | ⭐ **Credentials section** | Done ✅    | Merged in PR #22. Spec `docs/superpowers/specs/2026-06-04-credentials-section-design.md`.                                          |

### 🧹 `equalsto.me` references

- ✅ All removed (BlogCard deleted, Normally `demoLink` + JSON-LD `sameAs` dropped). Don't re-add.

### 🟡 Open decisions (ask, don't assume)

- ✅ Decided: v4 moves to a **new repo** (no fork history), staged later. Work in place here until then. Target stack: Astro 5 + React 19 islands (master plan §2).
- Blog source format (Markdown/MDX files in repo is the default proposal).
- ✅ Decided (2026-12-08): Services prices are revealed inside the estimator only (cards show price after "Add"); leads via Formspree with send-it-yourself fallback.

---

## 2. 🎭 Project Vitals

| Property    | Value                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Repo        | [Dave-Vermeulen/Portfolio-2.0](https://github.com/Dave-Vermeulen/Portfolio-2.0)                                          |
| Deployed at | [dawudvermeulen.vercel.app](https://dawudvermeulen.vercel.app/)                                                          |
| Runtime     | React 18, Vite 5, react-router-dom v6, react-icons, react-github-calendar, @calcom/embed-react, react-phone-number-input |
| Analytics   | `@vercel/analytics`, `@vercel/speed-insights`                                                                            |
| Tooling     | ESLint 8, Prettier 3, Husky + lint-staged (pre-commit), sharp (image scripts)                                            |
| Language    | JavaScript + **JSDoc types**. No TypeScript unless explicitly requested.                                                 |
| Package mgr | npm                                                                                                                      |

---

## 3. 🎨 Design Tokens (Palette A — Indigo/Lavender)

All tokens live in **`src/styles/tokens.css`**: `:root` / `[data-theme='dark']` (default) and `[data-theme='light']` (via `ThemeToggle` + `useTheme`).

| Token                    | Dark hex  | Used for                         |
| ------------------------ | --------- | -------------------------------- |
| `--color-bg`             | `#060813` | html bg (body is transparent!)   |
| `--color-surface`        | glass     | cards/panels (`-solid` = opaque) |
| `--color-surface-2`      | `#1d2547` | borders, hover bg                |
| `--color-primary`        | `#473bf0` | buttons, active links, focus     |
| `--color-primary-strong` | `#2f24c7` | pressed / high-contrast primary  |
| `--color-mid`            | `#6665dd` | gradients, hover                 |
| `--color-secondary`      | `#9b9ece` | hover text, accents              |
| `--color-muted`          | `#acadbc` | dividers, citations              |
| `--color-text`           | `#f3f4f6` | headings, body                   |
| `--color-text-muted`     | `#9ca3af` | meta, subtext                    |
| `--color-accent-text`    | `#8584f0` | accent-coloured text (AA both)   |
| `--color-danger*`        | `#f87171` | form errors (`-bg`, `-border`)   |

- ⚠️ **Contrast:** `--color-text-muted` and `--color-secondary` are for body-size text on `--color-bg`/`--color-surface` only — never on `--color-primary`. Check AA when adding pairings.
- 🔒 **Never change any hex inside `src/Assets/avatar.svg`** (royal-blue hoodie avatar).
- Font: Raleway via `@fontsource/raleway`.
- 🌌 Sky tokens `--sky-*`, `--nebula-*`, glow tokens for the avatar. **`body` must stay transparent** or the starfield (z-index -1) is hidden. Star positions: `npm run generate:stars`.

---

## 4. 📂 Repository Structure (actual, today)

```text
src/
├── main.jsx · App.jsx              # entry + BrowserRouter, lazy routes (Home eager)
├── styles/   tokens.css · global.css
├── hooks/    useTheme · useTypewriter · useMouseTilt
├── data/     identity · experience · profile · resume · projects · seo · pricing · catalog · quotes
├── lib/      validation · formspree (sendLead) · directLinks · cvRequest · estimator/
├── Assets/   images, avatar.svg, Projects/*.webp
└── components/
    ├── Stars.jsx/.module.css       # ⭐ pure-CSS starfield (3 layered drifts)
    ├── Navbar · Footer · ThemeToggle · ScrollToTop · ErrorBoundary
    ├── Home/       Home, Home2, Type, BlogCard
    ├── About/      About, AboutCard, Github, Techstack, Toolstack, Timeline,
    │               Testimonials, Credentials + credentials.config.js
    ├── Projects/   Projects, ProjectCards
    ├── Resume/     ResumeNew (web CV, 3 lenses `?lens=`) + CvRequestForm
    ├── Contact/    Contact (channels) + Booking/ (BookingForm → BookingEmbed [Cal.com], constants.js)
    └── NotFound/
public/   favicons, og-image.png, manifest, robots.txt, sitemap.xml
scripts/  image conversion, OG/icon generation, avatar tweaks
docs/superpowers/{specs,plans}/   # design specs + implementation plans
```

**Routes:** `/` · `/about` · `/project` · `/resume` · `/services` · `/contact` · `*` (404)
**Planned routes:** `/blog` · `/blog/:slug`

### 🎯 Target content model (proposed — confirm before building)

```text
src/data/
├── projects.js     # PROJECTS[]  (slug, img, title, description, tags, ghLink?, demoLink?, featured?)
├── services.js     # SERVICES[]  (slug, name, blurb, icon, cta)
└── blog/*.md(x)    # posts with frontmatter (title, date, summary, tags)
```

When a route/page is added: update `App.jsx`, `Navbar`, `public/sitemap.xml`, and `index.html` JSON-LD if relevant.

---

## 5. ⭐ Must Preserve

- **Starfield** (`Stars.jsx` + `Stars.module.css`) — nebulae, 3 drift layers (60/110/180s, seamless), twinkle groups, shooting stars. Pure CSS, all off under reduced motion.
- **Avatar** (`Home/Avatar.jsx` + `hooks/useAvatarMotion.js`) — spring tilt, halo, idle look-around, press reactions from `data/avatar.js`.
- **No public PDFs** — CVs are emailed on request (`docs/cv-request-reply.md`); `src/security/no-pdfs.test.js` enforces it.
- **Responsive from 320px**, skip-link, focus rings, reduced motion.
- **Lazy routes** — only Home is eager; new pages must be `lazy()` imports.

---

## 6. 🛠️ Common Operations

- 🎨 **Retheme:** edit `src/styles/tokens.css` (both dark and light blocks).
- 💬 **Add an About quote:** append to `QUOTES` in `src/data/quotes.js` — every quote needs a checkable `source` (test-enforced). One is picked at random per page load.
- 🪪 **Single sources of truth (test-enforced):**
  - `src/data/identity.js`: name, headline, email, phone/WhatsApp, profiles, Cal events + link helpers. Never hard-code these elsewhere.
  - `src/data/experience.js`: employers, dates, certifications and `METRICS` (the only numbers copy may claim).
  - Off-site links use `components/ExternalLink.jsx`; form leads use `sendLead` (`lib/formspree.js`); input rules live in `lib/validation.js`.
- ✍️ **Profile copy** (Home/About/Contact intros, highlights, stack, timeline): `src/data/profile.js`. `**bold**` and same-site `[label](/path)` render via `RichText`. Banned references are listed in `src/data/profile.test.js`.
- 🔍 **Per-page SEO:** titles/descriptions in `src/data/seo.js` (applied by `RouteMeta.jsx`). `index.html` home meta + JSON-LD are **generated at build** from `src/data` (`scripts/seo-html.js`); don't hand-edit them.
- 🔒 **Edited the inline script in `index.html`?** Update its sha256 in the `vercel.json` CSP — `npm test` prints the new hash.
- 📝 **Architecture brief for engineers:** `docs/ARCHITECTURE-REPORT.md` (temporary).
- 🚀 **Add a project:** add an entry to `PROJECTS` in `src/data/projects.js`; image → `src/Assets/Projects/*.webp` (`npm run images` converts).
- ⭐ **Add a credential wallet:** add to `CREDENTIALS` in `src/components/About/credentials.config.js`.
- 📅 **Change Cal.com links:** `CAL_EVENTS` in `src/data/identity.js`.
- 📮 **Formspree endpoint:** set `VITE_FORMSPREE_ENDPOINT` in `.env.local` (+ Vercel env vars). Only `https://formspree.io/f/<id>` is accepted. Without it, dev skips the POST. New third-party origin? Add it to the CSP and to `RUNTIME_ORIGINS` in `src/security/headers.test.js`.
- ⚠️ **`react-phone-number-input` gotcha:** expose the input via the top-level `inputRef` prop. Never put `ref` in `numberInputProps` — it breaks `focusInputOnCountrySelection` (throws on country-dropdown clicks).
- 💰 **Change prices/rates:** `src/data/pricing.js` (rates, VAT, `PRICING_STATUS`); items + hours in `src/data/catalog.js`. Engine ported from go2tech-website (`src/lib/estimator/`). Quote leads post to the same Formspree endpoint.
- 🧰 **Add a tech/tool icon:** `TECH` / `TOOLS` arrays in `About/Techstack.jsx` / `Toolstack.jsx`.
- 🖼️ **Regenerate OG image / icons:** `npm run generate:og` / `npm run generate:icons`.

---

## 7. 🧪 Quality Gates (run before claiming done)

```bash
npm run lint     # ESLint, --max-warnings 0 — must pass
npx prettier --check .   # formatting must be clean (npm run format writes fixes)
npm test         # Vitest unit tests (src/**/*.test.js) — must pass
npm run test:e2e # Playwright: every page × 320/375/1280 × both themes + key flows (e2e/)
npm run build    # Vite build — must succeed with zero warnings
```

- Accessibility: `e2e/a11y.spec.js` runs axe (WCAG 2.2 AA) on every page × both themes × 3 viewports. Purple text uses `--color-accent-text`, never `--color-mid`.
- New page or flow → add a spec in `e2e/` (use `e2e/fixtures.js`: offline, fails on console errors). First run: `npx playwright install chromium`.
- For UI changes: run `npm run dev` and check the affected page at **375px** and desktop, both themes.
- Husky runs lint-staged on commit (eslint --fix + prettier) — don't bypass it.

---

## 8. 🚫 Things to Avoid

- New dependencies without asking (see Directive 2).
- Hard-coded colors, inline color styles, or one-off CSS outside CSS Modules/tokens.
- Content arrays defined inside components — put them in `src/data/`.
- Links to `equalsto.me` (dead).
- Breaking the starfield drift speeds. Publishing CV PDFs.
- Large rewrites before the rebuild-vs-refactor decision is made.

---

## 9. 🧠 How to Talk to Me (non-negotiable)

Operator has ADHD + right-brain dominance.

- **Short summary first** → details in bullets/tables. No walls of text.
- **Explain _why_ before _how_.**
- **Show before/after diffs** for big changes.
- **Numbered steps** for instructions.
- **Emojis as visual anchors:** ✅ 🚀 🎨 🐛 ⭐ 📦 🔍 📱 📄 🧹 🔒
- One question at a time when something is ambiguous; offer a recommended option.

---

`CLAUDE.md` is for AI agents · `README.md` is for humans · keep this file **under 250 lines**.

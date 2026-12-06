# CLAUDE.md — Dawūd Vermeulen Portfolio (v4 in progress)

> **Mission:** A personal site that gets Dawūd hired or booked — role-specific resumes, real projects, a blog, and a services offering.
> **Stack (today):** React 18 + Vite 5 + CSS Modules + react-router-dom v6 + react-pdf v9, deployed on Vercel.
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
8. **User commits.** Never run `git commit` / `git push`. Leave changes staged-ready and summarise the diff.

---

## 1. 🧭 Roadmap — Active Workstreams

| #   | Workstream                 | Status      | Notes                                                                                                                                |
| --- | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 🎨 **Design refresh**      | Planned     | New visual direction TBD. Starfield is preserved unless the redesign explicitly replaces it.                                         |
| 2   | 🧹 **Refactor / rebuild**  | Decision 🟡 | Repo originated from someone else's project. May rebuild clean in a **new GitHub repo**. Don't do large rewrites here until decided. |
| 3   | 📄 **Role-based resumes**  | Done ✅     | 4 roles in `src/data/resumes.js`; picker on `/resume?role=<slug>`, all pages rendered, per-role download filename.                   |
| 4   | 🚀 **Projects overhaul**   | Planned     | Replace the existing `PROJECTS` entries with new work.                                                                               |
| 5   | ✍️ **Blog reintroduced**   | Planned     | Native blog on this site. **Remove every `equalsto.me` link — the site is dead.**                                                    |
| 6   | 📦 **Services page**       | Planned     | New `/services` route listing offerings, e.g. Removals, Stock Deliveries, Sensitive Deliveries.                                      |
| 7   | ⭐ **Credentials section** | Done ✅     | Merged in PR #22. Spec `docs/superpowers/specs/2026-06-04-credentials-section-design.md`.                                            |

### 🧹 Known `equalsto.me` references (kill list)

- `src/components/Home/BlogCard.jsx` (`BLOG_URL` + doc comment)
- `src/data/projects.js` (Normally 🍋 `demoLink`)
- `index.html` (JSON-LD `sameAs`)

### 🟡 Open decisions (ask, don't assume)

- Rebuild in a new repo vs. refactor in place — and if rebuilding, keep Vite/JSX or move stack?
- Blog source format (Markdown/MDX files in repo is the default proposal).
- Services: pricing shown or "request a quote"? Contact flow per service?

---

## 2. 🎭 Project Vitals

| Property    | Value                                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Repo        | [Dave-Vermeulen/Portfolio-2.0](https://github.com/Dave-Vermeulen/Portfolio-2.0)                                                        |
| Deployed at | [dawudvermeulen.vercel.app](https://dawudvermeulen.vercel.app/)                                                                        |
| Runtime     | React 18, Vite 5, react-router-dom v6, react-pdf v9, react-icons, react-github-calendar, @calcom/embed-react, react-phone-number-input |
| Analytics   | `@vercel/analytics`, `@vercel/speed-insights`                                                                                          |
| Tooling     | ESLint 8, Prettier 3, Husky + lint-staged (pre-commit), sharp (image scripts)                                                          |
| Language    | JavaScript + **JSDoc types**. No TypeScript unless explicitly requested.                                                               |
| Package mgr | npm                                                                                                                                    |

---

## 3. 🎨 Design Tokens (Palette A — Indigo/Lavender)

All tokens live in **`src/styles/tokens.css`**: `:root` / `[data-theme='dark']` (default) and `[data-theme='light']` (via `ThemeToggle` + `useTheme`).

| Token                    | Dark hex  | Used for                        |
| ------------------------ | --------- | ------------------------------- |
| `--color-bg`             | `#0a0f1a` | body / page bg                  |
| `--color-surface`        | `#111827` | cards, panels, footer           |
| `--color-surface-2`      | `#1a2236` | borders, hover bg               |
| `--color-primary`        | `#473bf0` | buttons, active links, focus    |
| `--color-primary-strong` | `#2f24c7` | pressed / high-contrast primary |
| `--color-mid`            | `#6665dd` | gradients, hover                |
| `--color-secondary`      | `#9b9ece` | hover text, accents             |
| `--color-muted`          | `#acadbc` | dividers, citations             |
| `--color-text`           | `#f3f4f6` | headings, body                  |
| `--color-text-muted`     | `#9ca3af` | meta, subtext                   |
| `--color-danger*`        | `#f87171` | form errors (`-bg`, `-border`)  |

- ⚠️ **Contrast:** `--color-text-muted` and `--color-secondary` are for body-size text on `--color-bg`/`--color-surface` only — never on `--color-primary`. Check AA when adding pairings.
- 🔒 **Never change any hex inside `src/Assets/avatar.svg`** (royal-blue hoodie avatar).
- Font: Raleway via `@fontsource/raleway`.

---

## 4. 📂 Repository Structure (actual, today)

```text
src/
├── main.jsx · App.jsx              # entry + BrowserRouter, lazy routes (Home eager)
├── styles/   tokens.css · global.css
├── hooks/    useTheme · useTypewriter · useMouseTilt
├── data/     projects.js · resumes.js   # content lives here (JSDoc-typed arrays)
├── Assets/   images, avatar.svg, resumes/<role>.pdf, Projects/*.webp
└── components/
    ├── Stars.jsx/.module.css       # ⭐ pure-CSS starfield (3 layered drifts)
    ├── Navbar · Footer · ThemeToggle · ScrollToTop · ErrorBoundary
    ├── Home/       Home, Home2, Type, BlogCard
    ├── About/      About, AboutCard, Github, Techstack, Toolstack, Timeline,
    │               Testimonials, Credentials + credentials.config.js
    ├── Projects/   Projects, ProjectCards
    ├── Resume/     ResumeNew (role picker + react-pdf viewer + download)
    ├── Contact/    Contact (channels) + Booking/ (BookingForm → BookingEmbed [Cal.com], constants.js)
    └── NotFound/
public/   favicons, og-image.png, manifest, robots.txt, sitemap.xml, pdf.worker.min.mjs
scripts/  image conversion, OG/icon generation, pdf worker copy, avatar tweaks
docs/superpowers/{specs,plans}/   # design specs + implementation plans
```

**Routes:** `/` · `/about` · `/project` · `/resume` · `/contact` · `*` (404)
**Planned routes:** `/blog` · `/blog/:slug` · `/services`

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

- **Starfield** (`Stars.jsx` + `Stars.module.css`) — three layered drift animations, no JS, respects reduced motion.
- **PDF viewer + download buttons** — react-pdf with the worker served from `public/pdf.worker.min.mjs` (`npm run generate:worker`).
- **Responsive from 320px**, skip-link, focus rings, reduced motion.
- **Lazy routes** — only Home is eager; new pages must be `lazy()` imports.

---

## 6. 🛠️ Common Operations

- 🎨 **Retheme:** edit `src/styles/tokens.css` (both dark and light blocks).
- 📄 **Add/swap a role resume:** drop the PDF in `src/Assets/resumes/<slug>.pdf` and add/edit its entry in `RESUMES` (`src/data/resumes.js`). First entry = default.
- 📝 **Architecture brief for engineers:** `docs/ARCHITECTURE-REPORT.md` (temporary).
- 🚀 **Add a project:** add an entry to `PROJECTS` in `src/data/projects.js`; image → `src/Assets/Projects/*.webp` (`npm run images` converts).
- ⭐ **Add a credential wallet:** add to `CREDENTIALS` in `src/components/About/credentials.config.js`.
- 📅 **Change Cal.com links:** `CAL_LINKS` in `src/components/Contact/Booking/constants.js`.
- 📮 **Formspree endpoint:** set `VITE_FORMSPREE_ENDPOINT` in `.env.local` (+ Vercel env vars). Without it, dev skips the POST.
- ⚠️ **`react-phone-number-input` gotcha:** expose the input via the top-level `inputRef` prop. Never put `ref` in `numberInputProps` — it breaks `focusInputOnCountrySelection` (throws on country-dropdown clicks).
- 🧰 **Add a tech/tool icon:** `TECH` / `TOOLS` arrays in `About/Techstack.jsx` / `Toolstack.jsx`.
- 🖼️ **Regenerate OG image / icons:** `npm run generate:og` / `npm run generate:icons`.

---

## 7. 🧪 Quality Gates (run before claiming done)

```bash
npm run lint     # ESLint, --max-warnings 0 — must pass
npx prettier --check .   # formatting must be clean (npm run format writes fixes)
npm run build    # Vite build — must succeed with zero warnings
```

- For UI changes: run `npm run dev` and check the affected page at **375px** and desktop, both themes.
- Husky runs lint-staged on commit (eslint --fix + prettier) — don't bypass it.

---

## 8. 🚫 Things to Avoid

- New dependencies without asking (see Directive 2).
- Hard-coded colors, inline color styles, or one-off CSS outside CSS Modules/tokens.
- Content arrays defined inside components — put them in `src/data/`.
- Links to `equalsto.me` (dead).
- Breaking the starfield drift speeds or the PDF worker setup.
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

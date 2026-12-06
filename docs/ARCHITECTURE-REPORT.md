# Portfolio — Current Architecture Report

> **Purpose:** Brief for the engineers before we decide how to rebuild the site.
> **Snapshot:** 2026-12-05 · branch `feat/resume-roles-arch-report` · package version `3.0.0`
> **Status:** Temporary working doc. Delete or move it once the rebuild plan is agreed.

---

## 1. TL;DR

- 🧱 A **static single-page app (SPA)**: React 18 + Vite 5, client-side routing, no backend, no database.
- 🚀 Hosted on **Vercel**. Every route rewrites to `index.html`, and security headers are set in `vercel.json`.
- 🎨 Styling is **CSS Modules + CSS custom properties** (design tokens), with dark and light themes.
- 📦 **11 runtime dependencies**, about **3.4k lines** of JS/JSX/CSS in `src/`.
- 📜 History: forked in 2019 from another developer's open-source portfolio (Soumyajit Behera). 206 commits. Migrated CRA → Vite and Bootstrap → CSS Modules in v3.
- 📅 Contact page has a **two-step booking flow**: lead form (posted to Formspree) → Cal.com embed.
- 📄 **New on this branch:** 4 role-specific resumes with a role picker (see §6).

---

## 2. Runtime Shape

```text
Browser
  └── index.html  (SEO meta, OG/Twitter tags, JSON-LD Person + WebSite, inline theme-init script)
        └── src/main.jsx  → <StrictMode><ErrorBoundary><App/></ErrorBoundary></StrictMode>
              └── App.jsx  → <BrowserRouter>
                    ├── skip-link · <Stars/> (CSS starfield) · <Navbar/> · <ScrollToTop/>
                    ├── <main> <Suspense> <Routes>
                    │     /          Home        (eager)
                    │     /about     About       (lazy)
                    │     /project   Projects    (lazy)
                    │     /resume    ResumeNew   (lazy)  ?role=<slug>
                    │     /contact   Contact     (lazy)  + Booking (form → Cal.com)
                    │     *          NotFound    (lazy)
                    ├── <Footer/>
                    └── Vercel <Analytics/> + <SpeedInsights/>
```

**External calls at runtime**

| Call                                                  | From                               | Why                     |
| ----------------------------------------------------- | ---------------------------------- | ----------------------- |
| `api.github.com` (via `react-github-calendar`)        | `About/Github.jsx`                 | contribution heatmap    |
| `va.vercel-scripts.com`, `vitals.vercel-insights.com` | `App.jsx`                          | analytics / web vitals  |
| `formspree.io` (POST, `VITE_FORMSPREE_ENDPOINT`)      | `Contact/Booking/BookingForm.jsx`  | booking lead capture    |
| `app.cal.com`, `embed.cal.com` (iframe)               | `Contact/Booking/BookingEmbed.jsx` | calendar booking        |
| `/pdf.worker.min.mjs` (self-hosted)                   | `Resume/ResumeNew.jsx`             | pdf.js rendering worker |

There is no other network I/O. All other content is hard-coded or bundled.

---

## 3. Dependencies

### Runtime (`dependencies`)

| Package                    | Version | Used for                     | Notes                                                |
| -------------------------- | ------- | ---------------------------- | ---------------------------------------------------- |
| `react`, `react-dom`       | 18.3    | UI                           | React 19 is available                                |
| `react-router-dom`         | 6.30    | client routing               | v7 is available                                      |
| `react-pdf`                | 9.2     | in-browser PDF resume viewer | biggest chunk (~370 kB raw / 110 kB gz)              |
| `react-icons`              | 5.6     | all icons                    | tree-shaken per import                               |
| `@calcom/embed-react`      | 1.5     | Cal.com booking embed        | iframe; CSP allows cal.com                           |
| `react-phone-number-input` | 3.4     | phone field in booking form  | ⚠️ use `inputRef`, never `ref` in `numberInputProps` |
| `react-github-calendar`    | 4.5     | GitHub contributions graph   | ~156 kB raw chunk                                    |
| `@fontsource/raleway`      | 5.2     | self-hosted font (400–700)   |                                                      |
| `@vercel/analytics`        | 1.6     | page analytics               |                                                      |
| `@vercel/speed-insights`   | 1.3     | Core Web Vitals              |                                                      |

### Dev (`devDependencies`)

| Package                                      | Used for                                             |
| -------------------------------------------- | ---------------------------------------------------- |
| `vite` 5 + `@vitejs/plugin-react`            | dev server (port 3000) + build → `build/`            |
| `eslint` 8 + react / hooks / refresh plugins | lint (`--max-warnings 0`), legacy `.eslintrc.cjs`    |
| `prettier` 3                                 | formatting (`.prettierrc`: single quotes, width 100) |
| `husky` 9 + `lint-staged` 16                 | pre-commit: eslint --fix + prettier on staged files  |
| `sharp`                                      | image scripts in `scripts/` (webp, OG image, icons)  |

### ⚠️ Dependency hygiene findings

- Formspree endpoint comes from `VITE_FORMSPREE_ENDPOINT` (`.env.local` locally, Vercel env vars in prod; template in `.env.example`). Without it, dev mode skips the POST.
- ESLint 8 is end-of-life. Moving to ESLint 9 means switching to the flat config format.
- No test runner (unit or E2E) is installed.

---

## 4. Source Layout

```text
src/
├── main.jsx · App.jsx
├── styles/
│   ├── tokens.css      # colours, radii, shadows, motion — dark (default) + light theme
│   └── global.css      # reset, base, scrollbar, skip-link, focus-visible rings
├── hooks/
│   ├── useTheme.js     # dark/light toggle, persisted in localStorage('dv-theme')
│   ├── useTypewriter.js# hero typing effect
│   └── useMouseTilt.js # 3D tilt on the home avatar (rAF, writes style.transform)
├── data/
│   ├── projects.js     # PROJECTS[] — JSDoc-typed content
│   └── resumes.js      # RESUMES[] — NEW: role → PDF mapping
├── Assets/             # webp images, avatar.svg (🔒 do not recolour), resumes/*.pdf
└── components/
    ├── Stars.*                 # pure-CSS 3-layer starfield
    ├── Navbar.* · Footer.* · ThemeToggle.* · ScrollToTop · ErrorBoundary
    ├── Home/      Home, Home2 (about blurb + tilt avatar), Type, BlogCard
    ├── About/     About, AboutCard, Github, Techstack, Toolstack, Timeline,
    │              Testimonials, Credentials + credentials.config.js
    ├── Projects/  Projects, ProjectCards
    ├── Resume/    ResumeNew (+ role picker)
    ├── Contact/   Contact (channel list) + Booking/ (Booking, BookingForm, BookingEmbed, constants.js)
    └── NotFound/
public/    favicons, manifest.json, og-image.png, robots.txt, sitemap.xml, pdf.worker.min.mjs
scripts/   convert-images, generate-og, generate-icons, copy-pdf-worker, avatar/skin/mouth tweaks
docs/      superpowers/specs + plans (design docs per feature)
```

### Where content lives (important for the rebuild)

| Content                | Location                                  | Shape                                      |
| ---------------------- | ----------------------------------------- | ------------------------------------------ |
| Projects               | `src/data/projects.js`                    | ✅ data array                              |
| Resumes                | `src/data/resumes.js` + `Assets/resumes/` | ✅ data array                              |
| Credential wallets     | `About/credentials.config.js`             | ✅ data array                              |
| Tech / tool icons      | `About/Techstack.jsx`, `Toolstack.jsx`    | ⚠️ arrays inside components                |
| Timeline, testimonials | `About/Timeline.jsx`, `Testimonials.jsx`  | ⚠️ inline in JSX                           |
| Blog teaser            | `Home/BlogCard.jsx`                       | ⚠️ hard-coded, links to dead `equalsto.me` |
| Contact channels       | `Contact/Contact.jsx`                     | ⚠️ inline constants                        |
| SEO / JSON-LD          | `index.html`, `public/sitemap.xml`        | ⚠️ hand-maintained                         |

---

## 5. Build, Deploy & Quality

| Concern  | Today                                                                                       |
| -------- | ------------------------------------------------------------------------------------------- |
| Build    | `vite build` → `build/`, target es2020, CSS code-split, PDFs as hashed assets               |
| Deploy   | Vercel, `framework: null`, SPA rewrite `/(.*) → /`                                          |
| Security | Strict CSP, HSTS preload, X-Frame DENY, nosniff, Permissions-Policy (`vercel.json`)         |
| Caching  | `/assets/*` immutable for 1 year (hashed filenames)                                         |
| SEO      | Static meta in `index.html`. Every route serves the same `<title>`/OG tags (SPA limitation) |
| Gates    | `npm run lint` · `npx prettier --check .` · `npm run build` (currently clean, 0 warnings)   |
| Tests    | ❌ none                                                                                     |
| CI       | ❌ none in repo (Vercel builds on push)                                                     |

---

## 6. Change on this branch: role-based resumes

- 4 PDFs added under `src/Assets/resumes/`: Full-Stack Product Engineer (default), Solutions Architect, Technical Product Owner, QA Engineer.
- The old `Dawūd_Vermeulen.pdf` has been **removed**.
- `/resume` now shows a **role picker** (`aria-pressed` buttons). The choice is stored in the URL (`/resume?role=solutions-architect`), so each version has a shareable link.
- The viewer now renders **every page**. Before, it showed only page 1, and the new CVs are 2–3 pages.
- Download uses a clean filename per role, e.g. `Dawud Vermeulen - QA Engineer.pdf`.

---

## 7. Known Limitations / Rebuild Inputs

1. **SEO:** an SPA with one static `<head>`. Blog posts, services and resume roles can't have their own titles, OG images or prerendered HTML without SSR/SSG.
2. **No content pipeline:** there's no Markdown/MDX support, so the blog can't come back without adding one.
3. **No backend:** forms rely on Formspree. A services page with quotes or per-service enquiries needs more than that (server functions or a richer form service).
4. **Legacy fork:** the code still carries patterns and history from the original 2019 template. A clean repo would drop that baggage.
5. **Weight:** `react-pdf` and `react-github-calendar` are the two heaviest chunks. Both are lazy, but worth reconsidering.
6. **Dead links:** `equalsto.me` appears in `BlogCard.jsx`, `projects.js` and the `index.html` JSON-LD.
7. **No tests or CI:** regressions are caught only by hand.

### Must carry over (whatever the stack)

- ⭐ Starfield look (pure CSS, reduced-motion aware)
- 🔒 `avatar.svg` colours unchanged
- 📄 In-browser resume viewing + download, per role
- ♿ Skip-link, focus rings, reduced motion, WCAG AA in both themes, 320px+ responsive
- 🔐 Current security headers (CSP, HSTS)

### Planned features the new architecture must support

| Feature        | Needs                                                                                  |
| -------------- | -------------------------------------------------------------------------------------- |
| Role resumes   | ✅ done (client-side); per-role SEO would need SSG                                     |
| New projects   | data file + images                                                                     |
| Blog           | Markdown/MDX pipeline, `/blog`, `/blog/:slug`, RSS, per-post meta                      |
| Services page  | `/services` listing (Removals, Stock Deliveries, Sensitive Deliveries, …), enquiry CTA |
| Design refresh | token system already in place; new direction TBD                                       |

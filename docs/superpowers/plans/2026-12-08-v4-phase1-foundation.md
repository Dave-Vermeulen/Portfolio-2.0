# v4 Phase 1: Repo + Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up `dv-portfolio-3` with an Astro 5 + TypeScript shell (layout, SEO, theme, starfield, nav, footer, 404, headers, CI, test harness), and all `src/data` and `src/lib` ported to TS with their tests, ready for page-by-page ports.

**Architecture:** Static Astro site. Every page uses one `BaseLayout.astro` that renders head meta + JSON-LD at build time from `src/data/seo.ts`. React is used only for islands (ThemeToggle in this phase). Data and logic are ported 1:1 from Portfolio-2.0 with their Vitest suites as the proof of equivalence.

**Tech Stack:** Astro 5, React 19 (islands), TypeScript strict, Vitest, Playwright + @axe-core/playwright, ESLint 9 flat config, Prettier 3, Husky + lint-staged, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-08-v4-astro-design.md` (in Portfolio-2.0). Later phases (one plan each, written when reached): 2 Home · 3 About · 4 Projects · 5 Resume · 6 Contact · 7 Services · 8 Blog · 9 Cutover.

**Paths:** `OLD` = `/home/dadv/work/Personal/Portfolio-2.0` (read-only source), `NEW` = `/home/dadv/work/Personal/dv-portfolio-3` (clone of `git@github.com:Dave-Vermeulen/dv-portfolio-3.git`).

## Global Constraints

- Every colour from `src/styles/tokens.css` (copied verbatim from OLD). No literal colours elsewhere (test-enforced, Task 3).
- Keep indigo/lavender palette and Raleway (`@fontsource/raleway`). No restyle in this phase.
- `src/Assets/avatar.svg` copied byte-for-byte; never edit its hex values.
- No public PDFs; no referees' contacts; banned names per OLD `src/data/profile.test.js`; only `METRICS` numbers in copy.
- TypeScript `strict: true`; `astro check` 0 errors; ESLint `--max-warnings 0`; Prettier clean; build 0 warnings.
- Theme key `localStorage['dv-theme']`, values `'light' | 'dark'`, default from `prefers-color-scheme`, applied to `<html data-theme>` before paint.
- `body` transparent (starfield at z-index -1); starfield drifts 60/110/180 s; all motion off under `prefers-reduced-motion: reduce`.
- URLs identical to today: `/`, `/about`, `/project`, `/resume`, `/services`, `/contact`; plus `/blog`, `/blog/[slug]` (Phase 8). `trailingSlash: 'never'`.
- `SITE_URL` stays `https://dawudvermeulen.vercel.app` (from `identity.ts`).
- Never push to `main` after the bootstrap commit; one branch + PR per task group; user merges. Commit + push and confirm local = remote before reporting.
- New dependencies beyond the spec's approved list need Dawūd's OK (Task 1 lists them).

## Review Focus

1. **Theme flash on first load / ClientRouter navigation:** a light-theme visitor must never see a dark frame, including after a view-transition navigation (Astro swaps `<html>` attributes). Test in Task 4.
2. **Strict CSP vs Astro-injected inline scripts:** any inline `<script>` in built HTML not in `script-src` hashes breaks the theme script silently in production. Test in Task 6 scans `dist/**/*.html`.
3. **Starfield/body background regressions:** a layout `background` on `body` or `main` hides the stars. Test in Task 4 asserts `body` computed background is transparent.
4. **Per-page meta duplication:** two pages sharing a title/description/canonical (or canonical with trailing slash) hurts SEO. Test in Task 3 checks every built page.
5. **Keyboard access to the mobile menu:** closed menu links must not be focusable; Escape closes it and returns focus. Test in Task 5.

---

### Task 1: Bootstrap repo, toolchain and CI

**Files:**

- Create in NEW: `package.json`, `astro.config.mjs`, `tsconfig.json`, `eslint.config.js`, `.prettierrc.json`, `.prettierignore`, `.lintstagedrc.json`, `.husky/pre-commit`, `.gitignore`, `.nvmrc` (`22`), `vitest.config.ts`, `.github/workflows/ci.yml`, `README.md`, `CLAUDE.md`, `src/pages/index.astro` (temporary `<h1>Dawūd Vermeulen</h1>`), `src/smoke.test.ts`

**Interfaces:**

- Produces npm scripts: `dev`, `build` (`astro check && astro build`), `preview`, `check` (`astro check`), `lint`, `format`, `test` (`vitest run`), `test:e2e` (`playwright test`).

- [ ] **Step 1:** `git clone git@github.com:Dave-Vermeulen/dv-portfolio-3.git NEW`. Bootstrap commit on `main`: `README.md` (one paragraph) + `.gitignore` (node_modules, dist, .astro, .env\*.local, test-results, playwright-report). Push. This is the only direct push to `main`. Then `git switch -c feat/foundation`.
- [ ] **Step 2:** Install. Runtime: `astro @astrojs/react react react-dom @fontsource/raleway react-icons`. Dev: `typescript @astrojs/check vitest @playwright/test @axe-core/playwright eslint @eslint/js typescript-eslint eslint-plugin-astro eslint-plugin-react-hooks eslint-plugin-jsx-a11y prettier prettier-plugin-astro husky lint-staged`. (`typescript-eslint`, `eslint-plugin-astro`, `prettier-plugin-astro`, `eslint-plugin-jsx-a11y` are tooling for the approved TS/Astro choice; flag them in the PR body.)
- [ ] **Step 3:** `astro.config.mjs`: `site: 'https://dawudvermeulen.vercel.app'`, `output: 'static'`, `trailingSlash: 'never'`, `build: { format: 'file' }`, `integrations: [react()]`. `tsconfig.json` extends `astro/tsconfigs/strict`, path alias `@/*` → `src/*`.
- [ ] **Step 4:** Write `src/smoke.test.ts` asserting `1 + 1 === 2`; run `npm test` → PASS. Run `npm run lint`, `npx prettier --check .`, `npm run build` → all clean.
- [ ] **Step 5:** CI `ci.yml`: jobs `verify` (npm ci, lint, prettier --check, `npm run check`, test, `npm audit --omit=dev --audit-level=high`, build) and `e2e` (needs verify; install chromium; `npx playwright test`; upload report on failure). Node 22. Triggers: push to `main`, PRs to `main`.
- [ ] **Step 6:** `CLAUDE.md`: copy OLD's §0 Prime Directives, §0.5, §5 Must Preserve, §7 gates, §8, §9 verbatim; replace stack/structure sections with the Astro layout from this plan; note "TypeScript strict". Keep under 250 lines.
- [ ] **Step 7:** Commit `chore: Astro 5 + TS toolchain, CI` and push `feat/foundation`.

### Task 2: Port data + lib to TypeScript with their tests

**Files:**

- Create in NEW (from OLD, `.js` → `.ts`, same exports): `src/data/{identity,experience,profile,seo,quotes,pricing,catalog,resume,projects,avatar}.ts` and their `*.test.ts`; `src/lib/{validation,formspree,directLinks,cvRequest}.ts` + tests; `src/lib/estimator/*` + tests; `src/Assets/**` (copied byte-for-byte, incl. `avatar.svg`, `Projects/*.webp`); `src/security/no-pdfs.test.ts`; `src/env.d.ts` (`ImportMetaEnv.VITE_FORMSPREE_ENDPOINT?: string` → rename to `PUBLIC_FORMSPREE_ENDPOINT`).

**Interfaces:**

- Produces: identical export names to OLD (`IDENTITY`, `SITE_URL`, `PROFILES`, `CONTACT`, `CAL_EVENTS`, `METRICS`, `EMPLOYERS`, `CERTIFICATIONS`, `ORG_LINKS`, `FOUNDER_TITLE`, `ROUTE_META`, `NOT_FOUND_META`, `PROJECTS`, `PROJECT_STATUS`, `ALL_TAGS`, `QUOTES`, `sendLead`, etc.). JSDoc `@typedef`s become exported TS types (`Project`, `ProjectStatus = keyof typeof PROJECT_STATUS`, …).
- `projects.ts` image fields become `ImageMetadata` (Astro asset imports).
- Env var renamed: `VITE_FORMSPREE_ENDPOINT` → `PUBLIC_FORMSPREE_ENDPOINT` (Astro convention); `formspree.ts` reads `import.meta.env.PUBLIC_FORMSPREE_ENDPOINT`.

- [ ] **Step 1:** Copy every OLD `src/data/*.test.js`, `src/lib/**/*.test.js`, `src/security/no-pdfs.test.js` to `.test.ts` unchanged except import paths. Run `npm test` → FAIL (modules missing). Record the OLD test count (`cd OLD && npm test`) — NEW must reach the same count for these files.
- [ ] **Step 2:** Port each module to `.ts` with types; no behaviour changes. `seo.ts` drops the `RouteMeta.jsx` comment; add `'/blog'` meta (title `Blog — ${N}`, description `Notes by ${N} on delivery, engineering and QA.`) and update `seo.test.ts` route list to `['/', '/about', '/project', '/resume', '/services', '/contact', '/blog']`.
- [ ] **Step 3:** `vitest.config.ts` uses `getViteConfig` from `astro/config` so `.webp` and `import.meta.env` resolve in tests.
- [ ] **Step 4:** Run `npm test` → PASS, count ≥ OLD's for ported files; `npm run check` → 0 errors.
- [ ] **Step 5:** Commit `feat: port data and lib to TypeScript (tests 1:1)`; push.

### Task 3: Styles, BaseLayout and build-time SEO

**Files:**

- Create: `src/styles/{tokens,global}.css` (verbatim from OLD), `src/styles/tokens.test.ts` (from OLD, glob `src/**/*.{css,astro}` and checks `<style>` blocks too), `src/lib/seo/jsonld.ts`, `src/lib/seo/jsonld.test.ts`, `src/components/Head.astro`, `src/layouts/BaseLayout.astro`, `src/pages/{index,about,project,resume,services,contact}.astro` (stubs), `public/*` (icons, `og-image.png`, `manifest.json`, `robots.txt` pointing to `/sitemap-index.xml`), `e2e/seo.spec.ts`
- Install: `@astrojs/sitemap`.

**Interfaces:**

- `personJsonLd(): Record<string, unknown>` and `websiteJsonLd(): Record<string, unknown>` in `jsonld.ts`, ported from OLD `scripts/seo-html.js` (same fields: name, jobTitle, roles, skills from `TECH_STACK`, `worksFor`/`alumniOf` from `EMPLOYERS`, certifications, `sameAs` from `PROFILES`, `ORG_LINKS`).
- `BaseLayout` props: `{ path: string; title?: string; description?: string; ogImage?: string; noindex?: boolean; jsonLd?: Record<string, unknown>[] }`. Title/description default to `ROUTE_META[path]`. Canonical = `SITE_URL + path` (no trailing slash; `/` stays `/`).
- Stub pages render `<BaseLayout path="/about"><h1>About</h1></BaseLayout>` etc. (Phases 2–7 replace them). Not deployed to production before cutover.

- [ ] **Step 1:** Port OLD `src/data/seo-html.test.js` assertions into `jsonld.test.ts` against `personJsonLd()` (no `equalsto.me`, has jobTitle, `sameAs` = profile URLs, no phone/email of referees). Run → FAIL.
- [ ] **Step 2:** Implement `jsonld.ts`; run → PASS.
- [ ] **Step 3:** Write `e2e/seo.spec.ts`: for each route, `title` and `meta[name=description]` equal `ROUTE_META[path]`, `link[rel=canonical]` = `SITE_URL + path`, `og:title`/`og:url`/`og:image` present, one `application/ld+json` parses to JSON with `@type: Person` on `/`; across all routes titles and canonicals are unique. Also assert `body` computed `background-color` is `rgba(0, 0, 0, 0)`. Run → FAIL.
- [ ] **Step 4:** Implement `Head.astro` (tags as in OLD `headTags()`, per-route values) and `BaseLayout.astro` (`<html lang="en-ZA">`, `Head`, skip-link `<a href="#main" class="skip-link">Skip to content</a>`, slot inside `<main id="main">`). Add `sitemap()` integration. Run e2e seo spec → PASS (needs Task 7's harness; if run before Task 7, run with a temporary `playwright.config.ts` from Task 7 Step 1).
- [ ] **Step 5:** Commit `feat: BaseLayout with build-time SEO + JSON-LD`; push.

### Task 4: Theme (no flash), starfield, view transitions

**Files:**

- Create: `src/components/ThemeInit.astro` (inline `is:inline` script, body copied from OLD `index.html` theme IIFE), `src/components/ThemeToggle.tsx` (+ `.module.css`, from OLD; `useTheme` hook → `src/hooks/useTheme.ts`), `src/components/Stars.astro` (+ `Stars.module.css` from OLD; markup from `Stars.jsx`), `e2e/theme.spec.ts`, `e2e/motion.spec.ts`
- Modify: `src/layouts/BaseLayout.astro` (add `ThemeInit` first in head, `<ClientRouter />`, `<Stars />` before nav)

**Interfaces:**

- `ThemeToggle` is a React island: `<ThemeToggle client:idle />`. Theme persists across `ClientRouter` swaps: re-apply `data-theme` on `astro:after-swap` inside `ThemeInit`'s script.

- [ ] **Step 1:** Write `e2e/theme.spec.ts`: (a) with `colorScheme: 'light'` and no storage, `html[data-theme]` is `light` at `DOMContentLoaded` (check via `page.addInitScript` + `MutationObserver` that no `dark` value was ever set); (b) toggle → `dv-theme` stored, survives reload; (c) after clicking a nav link (view transition), `data-theme` unchanged. Run → FAIL.
- [ ] **Step 2:** Implement `ThemeInit`, `useTheme.ts`, `ThemeToggle.tsx`. Run → PASS.
- [ ] **Step 3:** Port OLD `e2e/motion.spec.js` cases that apply to the shell to `motion.spec.ts`: reduced motion → no `startViewTransition` calls and stars not animating; view-transition names unique per page; Back works after a transitioned navigation. Run → FAIL; add `ClientRouter`, `Stars`, the `vt-*` keyframes from OLD `global.css` (already copied), and `view-transition-name` on nav/footer (Task 5). Run → PASS.
- [ ] **Step 4:** Commit `feat: theme without flash, starfield, view transitions`; push.

### Task 5: Navbar, mobile menu, Footer, 404

**Files:**

- Create: `src/components/Navbar.astro` + `Navbar.module.css` (from OLD incl. frosted blur, `visibility` menu fix, staggered items, `view-transition-name: site-nav`), `src/components/Footer.astro` + `.module.css` (`site-footer`), `src/components/ExternalLink.astro` (same attributes as OLD `ExternalLink.jsx`: `target="_blank" rel="noopener noreferrer"` + sr-only "(opens in a new tab)"), `src/pages/404.astro` (from OLD `NotFound`, uses `NOT_FOUND_META`, `noindex`), `e2e/navigation.spec.ts`
- Modify: `BaseLayout.astro` (Navbar before `main`, Footer after)

**Interfaces:**

- Navbar menu behaviour is a small inline module script in `Navbar.astro` (no React): toggle button `aria-controls="primary-menu"` + `aria-expanded`; scrolled class at `scrollY >= 20`; Escape closes and focuses the toggle; closes on navigation (`astro:after-swap`). Nav items come from a `NAV_ITEMS` array in `src/data/nav.ts` (`{ href, label, icon }`, the six routes; Blog added in Phase 8).
- `aria-current="page"` on the active link (match `Astro.url.pathname`).

- [ ] **Step 1:** Port OLD `e2e/navigation.spec.js` (incl. frosted-glass `backdrop-filter` contains `blur`, `aria-current` with `includeHidden`) plus: closed menu links not focusable at 375px (Tab from toggle skips them); Escape closes and toggle is focused; footer has no horizontal overflow at 320px; unknown URL returns the 404 page with `meta[name=robots]` `noindex`. Run → FAIL.
- [ ] **Step 2:** Implement Navbar, Footer, ExternalLink, 404, `nav.ts`. Run → PASS.
- [ ] **Step 3:** Commit `feat: navbar, mobile menu, footer, 404`; push.

### Task 6: Security headers (vercel.json) with CSP for built HTML

**Files:**

- Create: `vercel.json` (from OLD minus the SPA `rewrites`; `buildCommand: npm run build`, `outputDirectory: dist`, `cleanUrls: true`, `trailingSlash: false`), `src/security/headers.test.ts`

**Interfaces:**

- CSP `script-src` = `'self'` + sha256 of every inline script in `dist/**/*.html` + Vercel analytics origins (only if analytics is added; it isn't in this phase). `RUNTIME_ORIGINS` as in OLD.

- [ ] **Step 1:** Port OLD `headers.test.js` to read built `dist/**/*.html` instead of `index.html` (test runs after `npm run build`; in CI order build before this test or have the test skip with a clear failure message if `dist` is missing — choose: fail with "run npm run build first"). Assert every inline script (excluding `ld+json`) hash is in `script-src`; no `unsafe-inline`/`unsafe-eval` in `script-src`; all OLD header assertions. Run → FAIL.
- [ ] **Step 2:** Write `vercel.json`; the test prints missing hashes; add them. Move `npm test` after `npm run build` in `ci.yml` (or add `pretest: astro build` only in CI). Run → PASS.
- [ ] **Step 3:** Commit `feat: security headers with hashed inline scripts`; push.

### Task 7: E2E harness, a11y, overflow, Lighthouse baseline

**Files:**

- Create: `playwright.config.ts` (from OLD: projects `mobile-320`, `mobile-375`, `desktop`; `webServer` = `npm run build && npx astro preview --port ${PORT}`; `maxFailures: 10` on CI), `e2e/fixtures.ts` (from OLD, `_vercel` route kept), `e2e/a11y.spec.ts` (from OLD; page list from `NAV_ITEMS` + `/does-not-exist`), `e2e/pages.spec.ts` (each route: 200, one `h1`, no horizontal overflow, no console errors)

- [ ] **Step 1:** Add the files; run `npx playwright install chromium && npm run test:e2e` → all specs from Tasks 3–7 PASS on all 3 viewports, both themes for a11y.
- [ ] **Step 2:** Lighthouse (mobile + desktop) on `/` and `/about` stub via `npx lighthouse` against `astro preview` with Playwright's Chromium; record scores in the PR body. Target 100 ×4 (Best Practices may show 96 locally only because of absent Vercel scripts; none are loaded in this phase, so expect 100).
- [ ] **Step 3:** Run every gate: `npm run lint`, `npx prettier --check .`, `npm run check`, `npm test`, `npm run build`, `npm audit --omit=dev`, `npm run test:e2e`. All clean.
- [ ] **Step 4:** Commit `test: e2e harness, a11y on every page, overflow checks`; push; confirm `git rev-parse HEAD` = `origin/feat/foundation`. Give Dawūd the PR title/body (foundation PR into `main`).

---

**Phase 1 done when:** `feat/foundation` is green on CI, PR open with gate output and Lighthouse scores, and pages render the real shell with stub bodies. Vercel stays connected to OLD until Phase 9 cutover; previews for NEW are optional (a separate temporary Vercel project, Dawūd's call at Phase 2).

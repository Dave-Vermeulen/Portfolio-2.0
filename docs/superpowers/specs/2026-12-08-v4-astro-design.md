# v4: Astro rebuild in a fresh repo — Design

> **Status:** Awaiting Dawūd's approval (2026-12-08). All open questions answered.
> **Supersedes** the stale parts of `2026-12-08-v4-master-plan.md` (see "What changed since the master plan").

## 1. Intent: why v4

The current site (React 18 SPA, Vite) already meets most v4 goals. v4 exists for three concrete gains:

1. **Clean ownership.** The repo was cloned from another user's fork and carries their history and contributors. v4 starts in a **new GitHub repo with no fork history**.
2. **Real HTML per page.** Per-route titles and Open Graph tags are added client-side today, so WhatsApp, LinkedIn and X previews show the Home preview for every link. A blog meant for sharing needs server-rendered meta.
3. **Mobile performance.** Content pages load the whole React app first; About scores ~71–73 on mobile Lighthouse. Astro ships HTML and loads JS only for interactive islands, the realistic route to the **100** bar.

Plus: the **blog** gets built once, in v4, not twice.

**Success =** v4 matches every page and behaviour of the current site, adds the blog, passes all gates (Lighthouse 100 ×4 mobile + desktop, axe clean, e2e green), and replaces the current deployment at the same URL.

## 2. Goals, non-goals, anti-goals

**Goals**

- Page-for-page parity: `/`, `/about`, `/project` (URL kept, so old shared links still work; builder's call), `/resume`, `/services`, `/contact`, 404.
- Blog: `/blog`, `/blog/[slug]`, Markdown/MDX posts, RSS, per-post OG image.
- Server-rendered unique title, description, canonical, OG and JSON-LD on every page.
- All current quality gates carried over and green on CI from the first PR.

**Non-goals (this rebuild)**

- New services, pricing changes or new content claims.
- Public CV PDFs (still emailed on request).
- A CMS or database.

**Anti-goals (a failure even if it "works")**

- Any period where the live site is worse than today: v4 replaces production only at full parity.
- Losing the starfield, avatar behaviour, accessibility or security headers.
- Invented claims, banned names, or a public CV/referee contact.
- Dependency sprawl: every new package is listed in §5 and approved with this doc.

## 3. Approaches considered

| Option                                                   | Trade-off                                                                      | Decision            |
| -------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------- |
| 1. Fresh repo, keep React + Vite                         | Cheapest; fixes history only. Previews and mobile speed stay broken.           | Rejected            |
| **2. Fresh repo, Astro 5 + React islands, page by page** | Real gains (HTML per page, little JS, native blog). Costs a page-by-page port. | **Chosen by Dawūd** |
| 3. Stay here, add Vite prerendering                      | Fixes previews only; keeps fork history and mobile JS cost.                    | Rejected            |

## 4. What changed since the master plan

The master plan's direction stands; these details are replaced:

| Master plan                                  | Now                                                                          |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| 4 role PDFs downloadable, `react-pdf` viewer | ❌ No public PDFs. Web CV (3 lenses) + "request my CV" form. No `react-pdf`. |
| 60%+ leakage, 2–3 hrs/week                   | Only `METRICS` in `experience.js` (40%; cleanup >95% faster).                |
| Lighthouse ≥ 95                              | 100 on all four, mobile and desktop.                                         |
| `/api/quote` via Resend                      | Formspree (`sendLead`), as today. No server code.                            |
| Terracotta/amber palette, new fonts          | **Open — see §9.**                                                           |
| TypeScript                                   | **Open — see §9.**                                                           |

## 5. Architecture

- **Astro 5**, static output (`output: 'static'`), deployed on Vercel. No server functions needed.
- **React islands** only where there's interaction: ThemeToggle, Avatar, Estimator, CV request form, Booking (Cal.com), project tag filter, About quote, GitHub calendar.
- **View transitions:** Astro's `<ClientRouter />` replaces our hand-written `usePageTransitions`; reduced-motion rules carry over.
- **Content:** `src/data/*.js` carried over as-is (identity, experience, profile, projects, pricing, catalog, quotes, seo). Blog posts in an Astro content collection `src/content/blog/*.md(x)` with a validated schema (title, date, summary, tags, draft).
- **SEO:** a `BaseLayout.astro` renders meta + JSON-LD from `src/data/seo.js` at build time. Replaces `RouteMeta.jsx` and `scripts/seo-html.js`. `@astrojs/sitemap` replaces the hand-kept `sitemap.xml`.
- **OG images:** generated at build per page and per post.

**New dependencies (approved with this doc):** `astro`, `@astrojs/react`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `@astrojs/check`; an OG image generator (builder's call: `satori` + `sharp`, or `astro-og-canvas`).
**Dropped:** `react-router-dom`, `vite` config/plugins (Astro wraps Vite).
**Kept:** React, `@calcom/embed-react`, `react-icons`, `react-github-calendar`, `react-phone-number-input`, `@fontsource/*`, Vercel analytics, Vitest, Playwright, `@axe-core/playwright`, ESLint, Prettier, Husky.

## 6. Carry-overs (must be identical in behaviour)

Starfield (3 drifts 60/110/180s, nebulae, twinkles, shooting stars; off under reduced motion) · avatar.svg (hex untouched) + motion · theme toggle with no flash (`dv-theme`) · skip-link, focus rings, 320px support · estimator (engine + tests unchanged) · Formspree leads with honeypot and send-it-yourself fallback · WhatsApp direct link · strict CSP + headers in `vercel.json` (recomputed for Astro's inline scripts) · `no-pdfs` test · all data-rule unit tests · axe on every page × theme × viewport.

## 7. Delivery

1. **New repo** (name per §9), one initial commit, CI on day one (lint, format, typecheck/check, unit, e2e, build).
2. **Foundation PR:** Astro shell, BaseLayout + SEO, tokens/global CSS, Stars, Navbar, Footer, ThemeToggle, 404, CI, headers.
3. **Page PRs**, one per page, in order: Home → About → Projects → Resume → Contact → Services. Each PR ports that page's e2e and a11y specs, which must be green.
4. **Blog PR:** collection, index, post page, RSS, OG images, 1 starter post (topic from Dawūd).
5. **Cutover:** Lighthouse 100 ×4 on every page, then go live as described in §10. The old repo is archived, not deleted.

Work happens in small PRs to the new repo; the current site stays live and unchanged (except fixes) until cutover.

## 8. Left to the builder

File layout inside the Astro repo, island boundaries beyond §5's list, the OG generator choice, how the e2e fixtures adapt, CSP hashing method for Astro inline scripts.

## 9. Decisions (Dawūd, 2026-12-08)

1. **Look:** keep indigo/lavender + Raleway for the rebuild. A restyle (master plan palette/fonts) is a separate later PR, once parity is proven.
2. **Lighthouse 100 wins over exact parity:** heavy features (GitHub calendar, Cal.com embed, starfield) stay but may load on scroll/click or be trimmed to hit 100 on mobile.
3. **TypeScript** (strict). `src/data/*.js` and the estimator are converted to `.ts` with the same tests.
4. **Repo:** `dv-portfolio-3`. Hosting: see §10.
5. **Blog:** a standard production-ready blog (collection, index with tags, post page with reading time + TOC, RSS, sitemap, `BlogPosting` + `BreadcrumbList` JSON-LD, per-post OG image). First real post: **"The Long Road to SeeDom"**, about Dawūd's journey to becoming an engineer, written together later. Until then, **3 placeholder posts** for layout work, marked `draft: true`. Builder's call: drafts render in dev and preview only and are excluded from production builds, sitemap and RSS, so no placeholder text is ever public.

## 10. Hosting (decided 2026-12-08)

**Stay on Vercel** until Dawūd buys a custom domain. Builder's call: reconnect the **existing** Vercel project to `dv-portfolio-3` at cutover, which keeps `dawudvermeulen.vercel.app`, env vars (Formspree endpoint), analytics and `vercel.json` headers. Rollback = reconnect the old repo.

**Later (separate decision):** buy a custom domain, then consider moving to Render (static site, free, CDN, headers via `render.yaml`; preferred over Heroku). That move would replace Vercel Analytics/Speed Insights and move headers out of `vercel.json`.

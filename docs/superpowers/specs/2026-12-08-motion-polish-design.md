# Motion & polish — design

**Branch:** `feat/motion-polish` · **Date:** 2026-12-08 · **Status:** approved (Dawūd: "go ahead with the motion and polish")

## Goal

Make the site feel alive and elegant with modern, CSS-first motion, without new dependencies, without hurting performance, and with every effect off under `prefers-reduced-motion`. The full visual redesign stays in v4.

## Principles

- **Progressive:** unsupported browsers and reduced-motion users get the static page with all content visible.
- **Tokens only:** motion tokens (`--ease-out`, `--ease-spring`, `--motion-slow`, `--glow`) in `tokens.css`; no literal colours in component CSS (test-enforced).
- **Proven by tests:** each behaviour has a test, and each test was shown to fail on the old behaviour.

## What ships

| Effect           | How                                                                                                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page transitions | View Transitions API (`hooks/usePageTransitions.js`); the next page's chunk is preloaded from the route table (`src/routes.js`) so the transition lands on the real page. Navbar and footer stay put. |
| Scroll reveals   | `.reveal` utility: scroll-driven animation (`animation-timeline: view()`), inside `@supports`.                                                                                                        |
| Entry animations | `.enter` utility: resume lens switch, CV-request confirmation, new About quote.                                                                                                                       |
| Mobile menu      | Items cascade in; closed menu is `visibility: hidden` (was keyboard-reachable while off-screen); token background (was dark in light mode).                                                           |
| Press feedback   | Buttons and button-links scale on press.                                                                                                                                                              |
| Typography       | `text-wrap: balance` (headings), `pretty` (body).                                                                                                                                                     |
| Theme fixes      | Scrolled navbar and 5 other components used literal colours; now `color-mix()` from tokens.                                                                                                           |

## Tests

- `e2e/motion.spec.js`: reduced motion = everything visible, no animations, no view transitions; with motion = reveals end at full opacity, links use a view transition and Back still works; closed mobile menu is hidden from keyboard.
- `src/styles/tokens.test.js`: no literal colours outside `tokens.css`.
- `src/data/seo.test.js`: route table in step with SEO meta and sitemap.

## Out of scope

New layouts, typography or brand identity (v4 design refresh, master plan §3); container-query component rewrites.

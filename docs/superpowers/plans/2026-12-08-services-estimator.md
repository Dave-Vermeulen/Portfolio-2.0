# Services & Estimator — Implementation Plan

**Spec:** `docs/superpowers/specs/2026-12-08-services-estimator-design.md` · **Branch:** `feat/services-estimator`
**Source reused:** `/home/dadv/work/G2T/go2tech-website` (owned by Dawūd, reuse approved 2026-12-08).

## Flow decided

Problem → Pick items → Size → **Your details** (captured via Formspree) → Estimate (print / PDF, book a call).
Like go2tech's `estimate → details` stages, but the problem comes first so the use case is always captured.

## Tasks

1. 🧪 Add `vitest` (devDep, approved) + `npm test` script.
2. 💰 `src/data/pricing.js`: rates, VAT, escalation thresholds, `PRICING_STATUS`, validity days.
3. 📦 `src/data/catalog.js`: 5 go2tech products (copy text verbatim, setup → hours × rate) + 4 hourly services. Bounds/ids in `src/lib/estimator/constants.js`.
4. 🧮 `src/lib/estimator/format.js` (port `format-zar.ts`), `engine.js` (port `pricing-engine.ts` + `hourly` model + VAT), `scope.js` (hand-written `normalizeScope`), `contact.js` (port `contactDetailsSchema` rules: name/link check, email, optional SA phone, budget, consent, honeypot), `quote-ref.js`.
5. ✅ Tests: port go2tech engine cases + new ones for hourly, VAT, scope clamping, contact rules, catalog integrity, formatting.
6. 🖥️ UI: `components/Services/` (page, product/service cards, capabilities) + `Services/Estimator/` (wizard, step components, summary, print sheet). Reuse `Booking/constants.js` (Formspree endpoint, email regex) and the dev-mode skip pattern.
7. 🔗 Wire: lazy route `/services`, Navbar link, sitemap, CLAUDE.md.
8. 🔍 Gates: `lint`, `prettier --check`, `test`, `build`; dev-server smoke at 375px + desktop.

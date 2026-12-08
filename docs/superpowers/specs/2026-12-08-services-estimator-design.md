# Services Page & ZAR Estimator — Design

**Date:** 2026-12-08 · **Status:** Draft, waiting on Dawūd's review · **Parent:** `2026-12-08-v4-master-plan.md` §5

## 1. ⚡ Summary

- 🛒 A new `/services` route: **products** (ready-made systems) + **services** (Dawūd's hours) + an **estimator** that turns a visitor's problem into an itemised ZAR estimate they can print or save as a PDF.
- ♻️ **Copied and adapted from `go2tech-website`**, not written from scratch: its pricing engine (`src/lib/pricing-engine.ts`), catalog shape (`src/content/catalog.ts`), ZAR formatting (`src/lib/format-zar.ts`), totals (`src/lib/line-totals.ts`), escalation rules, and its print-to-PDF approach.
- 💰 **Dawūd's rates drive the price:** setup work = **hours × rate** (R299 launch / R450 standard). Monthly fees for products stay fixed amounts.
- 🧱 Built **in this repo** (React + Vite, JS + JSDoc) as stack-agnostic modules. They're plain functions and data, so they port to the v4 Astro repo unchanged (or with types added).

## 2. 🎯 Goals / Non-goals

**Goals**

1. `src/data/pricing.js`: rates, VAT config, escalation thresholds, `PRICING_STATUS`.
2. `src/data/catalog.js`: products and services (adapted from go2tech), each with its own pricing model.
3. `src/lib/estimator/`: a pure `calculateEstimate(scope)` that returns line items, totals (setup / monthly, excl. and incl. VAT), and the reasons a call is needed. Plus `normalizeScope()` for input checks and `formatZar()`.
4. `/services` page: hero, product grid, service grid, capabilities strip, estimator.
5. Estimator flow: pick items → describe the problem (free text) → size options → summary → **Print / Save as PDF** + **Book a call** (Cal.com) with the quote reference.
6. Unit tests for the engine, catalog and formatting.

**Non-goals (later)**

- Saving or emailing quotes (`/api/quote` + Resend). That needs serverless; it goes to v4.
- Interactive product demos (go2tech's `components/demos/`).
- Blog, design refresh (separate specs).

**Anti-goals**

- Prices in two places (catalog vs UI copy).
- Placeholder prices shown as final: while `PRICING_STATUS === 'placeholder'`, the UI shows an "indicative pricing" badge.
- Any personal data stored or sent without a submit.

## 3. ♻️ What we take from go2tech (and what changes)

| go2tech source                                  | Portfolio target                    | Change                                                                                   |
| ----------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------- |
| `lib/pricing-engine.ts` `calculateQuote`        | `lib/estimator/engine.js`           | TS → JS + JSDoc. Same line-item shape. Adds the `hourly` model and VAT totals            |
| `lib/pricing-engine.ts` `evaluateEscalation`    | `lib/estimator/engine.js`           | Same idea; thresholds come from `pricing.js`; product-specific rules kept where relevant |
| `lib/scope-schema.ts` (Zod)                     | `lib/estimator/scope.js`            | **No Zod** (new dep). Hand-written `normalizeScope()` with the same bounds and defaults  |
| `lib/scope-constants.ts`                        | `lib/estimator/constants.js`        | Only the bounds/ids for the products we keep                                             |
| `lib/format-zar.ts`, `lib/line-totals.ts`       | `lib/estimator/format.js`, `totals` | Copied almost verbatim (no-break-space grouping, true minus sign)                        |
| `content/catalog.ts`                            | `data/catalog.js`                   | Subset of products + Dawūd's 4 services; setup priced as hours × rate                    |
| `components/calculator/*` (wizard, summary)     | `components/Services/Estimator/*`   | Re-built in CSS Modules (go2tech uses Tailwind). Wizard state logic ported where it fits |
| `components/quote/PrintButton` + `@media print` | `Estimator/PrintButton.jsx` + CSS   | Same: `window.print()` + print stylesheet                                                |
| `*.test.ts` (Vitest)                            | `src/lib/estimator/*.test.js`       | Ported test cases, re-pointed at the new numbers                                         |

## 4. 📦 Catalog

### Products (from go2tech; ready-made systems)

| Slug              | Name                            | Pricing model (kept) | Setup                     | Monthly                           |
| ----------------- | ------------------------------- | -------------------- | ------------------------- | --------------------------------- |
| `whatsapp-nlp`    | WhatsApp NLP Engine (chatbot)   | `tiered`             | 40 h                      | R1 500 / R3 500 / R8 000 by tier  |
| `dispensary-os`   | Trichome Dispensary OS          | `per_branch`         | 32 h per branch           | R1 800 per branch                 |
| `medtech-dash`    | MedTech Dash                    | `org_scale`          | 50 h / 150 h / 400 h      | R2 500 / R7 500 / R22 000         |
| `commerce-dash`   | Multi-Channel Commerce Dash     | `per_marketplace`    | 60 h                      | R1 200 per marketplace + SKU band |
| `managed-hosting` | Managed Cloud & Web-App Hosting | `hosting_tier`       | 8 h / 20 h / 50 h per app | R650 / R1 800 / R4 500 per app    |

- Setup hours are go2tech's placeholder setup fee ÷ R299, rounded. At the launch rate they land on almost the same rand amounts. **All figures are placeholders until Dawūd confirms.**
- Products link to their go2tech page where one exists ("Learn more on GO2TECH").

### Services (Dawūd's hours; master plan §5)

| Slug                  | Name                                            | Model    | Default hours | Rate tier            |
| --------------------- | ----------------------------------------------- | -------- | ------------- | -------------------- |
| `launch-site`         | Rapid Launch Website / Landing Page             | `hourly` | 24            | launch (R299)        |
| `mvp-build`           | Full-Stack Web App / MVP Build                  | `hourly` | 120           | choosable (R299/450) |
| `qa-audit`            | Architecture, Performance & QA Automation Audit | `hourly` | 40            | standard (R450)      |
| `product-ops-support` | Technical Product & Operations Support          | `hourly` | 20 / month    | choosable, monthly   |

The visitor can change hours within bounds, using size presets (S / M / L) as the main control so nobody has to guess hours.

## 5. 💰 Pricing config (`src/data/pricing.js`)

```js
export const PRICING_STATUS = 'placeholder'; // 'final' hides the indicative badge
export const RATES = {
  launch: { label: 'Launch rate', hourlyZar: 299 },
  standard: { label: 'Standard rate', hourlyZar: 450 },
};
export const VAT = { rate: 0.15, registered: false }; // false → "VAT not charged"
export const ESCALATION = { setupZar: 85_000, monthlyZar: 15_000, maxBranches: 5 };
export const QUOTE_VALID_DAYS = 14;
```

## 6. 🧮 Engine contract

```js
/** @returns {{ lineItems: LineItem[], totals: Totals, escalationReasons: EscalationReason[], needsCall: boolean }} */
calculateEstimate(scope);

/** @typedef {{ id: string, slug: string|null, label: string, kind: 'setup'|'monthly', quantity: number, unitZar: number, totalZar: number }} LineItem */
/** @typedef {{ setupZar: number, monthlyZar: number, vatZar: { setup: number, monthly: number }, inclVat: { setup: number, monthly: number } }} Totals */
```

- Pure and deterministic: no `Date`, no `toLocaleString` (go2tech's rule; it keeps SSR in v4 safe).
- `scope` = `{ selected: slug[], problem: string, options: {...} }`. Anything unknown or out of bounds → clamped/defaulted by `normalizeScope()`.
- Escalation reasons (shown as "Let's talk first"): custom/MVP builds over threshold, hospital-scale MedTech, more than 5 branches, totals over thresholds.

## 7. 🖥️ UX flow (375px first)

1. **Browse:** product + service cards, each with "From R…" (derived from the engine, never typed by hand) and **Add to estimate**.
2. **Estimator** (`#estimator`), 3 steps with a progress bar:
   1. _Your problem:_ free text (max 1 000 chars) + "what kind of business" chips.
   2. _Size it:_ only the options for the selected items (tier, branches, scale, hours preset, rate tier).
   3. _Your estimate:_ itemised table, setup vs monthly, VAT line, "indicative" badge, quote ref `DV-YYYYMMDD-XXXX` (made when the summary opens, not in the engine).
3. **Actions:** 🖨️ Print / Save as PDF · 📅 Book a call (Cal.com link with the quote ref + total in `notes`) · ✏️ Edit.
4. **Print sheet:** a clean A4 layout with logo/name, ref, date, valid-until, the problem text, line items, totals and the disclaimer. Navbar, starfield and buttons are hidden.

- ♿ Steps are a `<form>` with `<fieldset>`/`<legend>`, live totals in an `aria-live="polite"` region, focus moves to each step heading, all controls usable by keyboard.
- 🎞️ Motion: card lift + total count-up, off under `prefers-reduced-motion`.

## 8. 🧪 Testing

- **Unit (Vitest):** ported go2tech engine cases (tiers, per-branch plurals, org scale, marketplace + SKU band, hosting per app), the new `hourly` model, VAT on/off, escalation rules, `normalizeScope` clamping, `formatZar` (grouping, negatives), "From R…" derivation, catalog integrity (unique slugs, every model handled).
- **Manual:** `/services` at 375px and desktop, both themes; print preview; keyboard-only run.
- Gates: `lint`, `prettier --check`, `build`, `test`.

## 9. 🔗 Wiring

- `App.jsx` lazy route `/services`; Navbar link; `public/sitemap.xml`; JSON-LD `Service`/`Offer` with `priceCurrency: "ZAR"` (only once prices are final).
- CSP: no new origins (Cal.com is already allowed).

## 10. ❓ Open questions (for Dawūd)

1. Confirm or replace the placeholder hours and monthly fees in §4.
2. Which other go2tech products to show? (Kept: chatbot, Trichome, MedTech, Commerce Dash, Hosting.) Options: Broker Client Services, Cloud & IT Ops, Product Support, Testing & QA, Applied AI.
3. Is the "Removals / Stock Deliveries / Sensitive Deliveries" logistics line still wanted on this page? If yes: what's the pricing unit (per trip, per km, per hour)?
4. Are you VAT-registered? (Default: no, so estimates say "VAT not charged".)

## 11. 🔒 Rate rule (added 2026-12-08)

- Everything is priced at the **standard rate (R450/hr)**; visitors can't pick a rate.
- Step 3 asks **"Is this your first project with me?"** Yes → a separate negative line re-prices all **setup** hours at the launch rate (R299/hr), labelled "first project, confirmed on our call". Monthly retainer hours are never discounted.
- No login: the discount is visible and non-binding; Dawūd verifies on the call (returning clients are known by email/name).
- "From R…" labels show the lowest price (new-client rate).

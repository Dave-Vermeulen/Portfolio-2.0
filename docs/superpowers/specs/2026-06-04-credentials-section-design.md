# Credentials & Certifications Section — Design Spec

**Date:** 2026-06-04
**Branch:** `feat/credentials`
**Author:** Dawud Vermeulen (with Claude)

## Goal

Add a Credentials section to `/about` that links visitors to Dawud's public credential wallets on **Credly** and **Accredible**. The section sits between Toolstack and Testimonials so the page flows: skills → proof → social proof.

Two consistent wallet cards, link-out only. No live badge thumbnails, no API fetches.

## Why this approach (Option C)

Investigated dynamic-pull (Option B):

- **Credly** exposes a public JSON endpoint (`/users/<slug>/badges.json`) — works, returns full badge data.
- **Accredible** returns 403 (Cloudflare); their wallet has no public JSON endpoint, and their API requires issuer auth keys.

Mixing dynamic Credly + static Accredible would create two visually different cards. Consistency wins for this audience (recruiters scanning quickly).

## Placement

In `src/components/About/About.jsx`, render between `<Toolstack />` and `<Testimonials />`:

```jsx
<h2 className={styles.heading}>
  <strong className={styles.accent}>Tools</strong> I use
</h2>
<Toolstack />

<h2 className={styles.heading}>
  <strong className={styles.accent}>Credentials</strong> &amp; Certifications
</h2>
<Credentials />

<Testimonials />
```

The heading reuses the existing `styles.heading` / `styles.accent` pattern already in `About.module.css` — no new heading styles needed.

## Files

```text
src/
├── Assets/
│   └── accredible-logo.png            # NEW — copied from ~/Downloads/661b0755122a164fb64071dd_Logo.png
└── components/
    └── About/
        ├── Credentials.jsx            # NEW — section component (grid of cards)
        ├── Credentials.module.css     # NEW — card + grid styles
        ├── credentials.config.js      # NEW — content config (mirrors Booking/constants.js pattern)
        └── About.jsx                  # EDIT — import + render Credentials between Toolstack and Testimonials
```

No new npm dependencies. `react-icons` (already installed) provides `SiCredly` for the Credly logo and `HiOutlineExternalLink` for the CTA icon.

## Config shape (`credentials.config.js`)

Static data array — one entry per platform. Keeping data separate from JSX makes future additions trivial. Because the file is JS (not JSON), the icon component and asset import live directly in the config — no string-to-component lookup needed.

```js
import { SiCredly } from 'react-icons/si';
import accredibleLogo from '../../Assets/accredible-logo.png';

export const CREDENTIALS = [
  {
    id: 'credly',
    platform: 'Credly',
    url: 'https://www.credly.com/users/dawud-vermeulen.3b0152c0',
    logo: { kind: 'icon', Component: SiCredly },
    blurb:
      'Verified badges from IBM, Google Cloud, AWS and Cisco — cloud, security, and design-thinking competencies.',
    cta: 'View my Credly wallet',
  },
  {
    id: 'accredible',
    platform: 'Accredible',
    url: 'https://www.credential.net/profile/dawdvermeulen506643/wallet',
    logo: { kind: 'image', src: accredibleLogo, alt: '' },
    blurb:
      'Industry-recognised certificates and digital credentials issued through the Accredible network.',
    cta: 'View my Accredible wallet',
  },
];
```

The `logo.kind` discriminator lets `Credentials.jsx` render either `<logo.Component aria-hidden="true" />` or `<img src={logo.src} alt={logo.alt} />` without conditional imports.

## Per-card anatomy

```text
┌──────────────────────────────────────────┐
│  ┌─────────────┐                         │
│  │ [LOGO CHIP] │  Credly                 │  ← h3, white text
│  └─────────────┘                         │
│                                          │
│  Verified badges from IBM, Google        │  ← blurb (secondary text)
│  Cloud, AWS and Cisco — cloud,           │
│  security, and design-thinking.          │
│                                          │
│  View my Credly wallet  ↗                │  ← CTA pill
└──────────────────────────────────────────┘
```

### Logo chip (the key dark-theme detail)

Both Credly and Accredible logos use brand colors designed for light backgrounds. The Accredible wordmark is solid black — invisible on `#0A0F1A`. Solution: render each logo on a near-white rounded chip inside the card.

- Chip background: `#FFFFFF` (hardcoded — we want a true white that flatters brand colors, not the off-white text token)
- Chip: ~64px wide × ~48px tall, `border-radius: 8px`, light shadow
- Logo: max-height ~32px, centered, preserves brand colors
- Accredible PNG sizing: object-fit contain, max-width ~100%, max-height ~32px (logo is 820×119, will scale down crisply)

This is a common pattern for dark-theme brand showcases (see Vercel, Linear) and is brand-safe per most brand guidelines.

### CTA

A pill-shaped link styled like a secondary button:

- Background: `var(--surface-2)`
- Border: 1px solid `var(--accent)` (the `#473bf0` indigo)
- Text: `var(--text-primary)`
- Icon: `HiOutlineExternalLink` after the label, indicates "opens in new tab"

The whole card is the clickable link; the CTA is the visible affordance. Card click and CTA click go to the same URL — they're the same `<a>` element.

## Interactions

| State          | Behavior                                                                      |
| -------------- | ----------------------------------------------------------------------------- |
| Default        | Card surface `var(--surface)`, border `var(--surface-2)`                      |
| Hover          | `translateY(-2px)`, border becomes `var(--accent)`, soft indigo glow shadow   |
| Focus-visible  | Same as hover + 2px focus ring using `var(--accent)`                          |
| Reduced motion | Skip `translateY`; keep border/glow change                                    |
| Touch          | iOS treats first tap as hover; second tap navigates. No `:focus-within` hack. |

Card markup:

```jsx
<a
  href={url}
  target="_blank"
  rel="noreferrer noopener"
  aria-label={`${platform} wallet — opens in a new tab`}
  className={styles.card}
>
  <div className={styles.logoChip}>{/* logo */}</div>
  <h3 className={styles.platform}>{platform}</h3>
  <p className={styles.blurb}>{blurb}</p>
  <span className={styles.cta}>
    {cta} <HiOutlineExternalLink aria-hidden="true" />
  </span>
</a>
```

## Responsive

- `≥ 768px`: 2-column CSS grid
- `< 768px`: single column, stacked
- Gap value: match whatever Techstack/Toolstack currently use in `About.module.css` for visual consistency. Implementation plan will read the exact token.

Grid uses `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` so it gracefully handles future card additions (e.g. a third platform).

## Accessibility

- Each card is one `<a>` — full card is a single focusable target, no nested interactive elements (avoids the "nested links" a11y trap).
- `aria-label` on the link includes "opens in a new tab" because target=\_blank.
- Logo `<img>` uses `alt=""` for Accredible because the platform name is rendered as text alongside (avoids duplicate announcement). `SiCredly` icon gets `aria-hidden="true"` for the same reason.
- Focus ring uses the existing site convention (2px solid `var(--accent)`).
- Section heading uses `<h2>` (matches Toolstack/Techstack headings); platform names are `<h3>` underneath.
- Reduced-motion respected via `@media (prefers-reduced-motion: reduce)`.

## Out of scope

Explicitly NOT doing:

- ❌ Individual badge thumbnails or a per-badge gallery
- ❌ Live API fetch from Credly (kept simple per Option C)
- ❌ Badge counter ("15 badges and growing")
- ❌ New npm packages
- ❌ Touching `Testimonials.jsx`, `Timeline.jsx`, or any unrelated About section
- ❌ Changing color tokens or global styles
- ❌ Adding a `/credentials` route

## Quality gates

Standard project gates (per CLAUDE.md):

```bash
npm run lint
npm run format
npm run build
```

Manual visual check on `npm run dev`: load `/about`, scroll to the new section, verify:

- Two cards render side-by-side on desktop
- Logos are visible (white chip background)
- Hover lift works
- Reduced-motion (DevTools → Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`) disables the lift but keeps the color change
- Both links open in new tabs and land on the right wallets
- Cards stack on a 375px viewport

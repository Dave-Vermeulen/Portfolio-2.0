# Credentials Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a two-card "Credentials & Certifications" section to `/about` linking out to Dawud's Credly and Accredible wallets.

**Architecture:** Static, link-only. One section component renders an array of platform configs as styled link cards. No live API fetches, no per-badge thumbnails, no new npm dependencies.

**Tech Stack:** React 18, Vite 5, CSS Modules, react-icons (already installed). Design tokens from `src/styles/tokens.css`.

**Branch:** `feat/credentials` (already created from master).

**No auto-commits:** This project's owner reviews and commits manually. Every "commit" step in this plan is a **review checkpoint** — stop, surface the diff to the user, and let them stage/commit. Do NOT run `git commit`.

**Spec:** `docs/superpowers/specs/2026-06-04-credentials-section-design.md`

**Testing approach:** Project has no test runner (no Vitest/Jest/RTL configured). Verification is `npm run lint`, `npm run build`, and a manual smoke check listed in Task 6.

---

## File Structure

| Path                                          | Action        | Purpose                                                                |
| --------------------------------------------- | ------------- | ---------------------------------------------------------------------- |
| `src/Assets/accredible-logo.png`              | Create (copy) | Brand wordmark used in Accredible card                                 |
| `src/components/About/credentials.config.js`  | Create        | Data + copy (URLs, blurbs, CTAs)                                       |
| `src/components/About/Credentials.module.css` | Create        | Grid + card + logo-chip + CTA styles                                   |
| `src/components/About/Credentials.jsx`        | Create        | Section component rendering the config as cards                        |
| `src/components/About/About.jsx`              | Modify        | Import and render `<Credentials />` between Toolstack and Testimonials |

---

## Task 1: Add Accredible logo asset

**Files:**

- Create: `src/Assets/accredible-logo.png` (from `/home/dadv/Downloads/661b0755122a164fb64071dd_Logo.png`)

- [ ] **Step 1: Copy the logo into Assets**

```bash
cp /home/dadv/Downloads/661b0755122a164fb64071dd_Logo.png src/Assets/accredible-logo.png
```

- [ ] **Step 2: Verify the file**

```bash
file src/Assets/accredible-logo.png
```

Expected output (or similar): `PNG image data, 820 x 119, 8-bit/color RGBA, non-interlaced`

- [ ] **Step 3: Review checkpoint**

Tell the user: "Accredible logo added at `src/Assets/accredible-logo.png` (16K, 820×119 PNG). Ready for you to review and stage. Continue to Task 2?"

Wait for go-ahead before proceeding.

---

## Task 2: Create the credentials config

**Files:**

- Create: `src/components/About/credentials.config.js`

- [ ] **Step 1: Create the config file**

Create `src/components/About/credentials.config.js` with this exact content:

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

- [ ] **Step 2: Lint the new file**

```bash
npm run lint -- src/components/About/credentials.config.js
```

Expected: no errors.

- [ ] **Step 3: Review checkpoint**

Tell the user: "Config created with both platforms. URLs, blurbs, and CTAs match the approved spec. Ready to review and stage."

Wait for go-ahead.

---

## Task 3: Create the CSS module

**Files:**

- Create: `src/components/About/Credentials.module.css`

Token reference (from `src/styles/tokens.css`):

- Backgrounds: `--color-surface`, `--color-surface-2`
- Accents: `--color-primary` (#473bf0), `--color-mid`, `--color-secondary`
- Text: `--color-text`, `--color-text-muted`
- Radii: `--radius-md`, `--radius-lg`
- Shadows: `--shadow-sm`, `--shadow-md`
- Motion: `--motion-fast`

Existing pattern to match (from `About.module.css` `.iconCard`): `translateY(-4px)` hover lift, border switches to `--color-primary`, shadow upgrades to `--shadow-md`, transitions on transform/border-color/box-shadow/color via `--motion-fast`. The Credentials card should feel like a bigger sibling.

- [ ] **Step 1: Create the CSS file**

Create `src/components/About/Credentials.module.css` with this exact content:

```css
.section {
  padding: 2rem 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem 1.5rem 1.25rem;
  background: var(--color-surface);
  border: 1px solid var(--color-surface-2);
  border-radius: var(--radius-lg);
  color: var(--color-text);
  text-decoration: none;
  box-shadow: var(--shadow-sm);
  transition:
    transform var(--motion-fast),
    border-color var(--motion-fast),
    box-shadow var(--motion-fast);
}

.card:hover,
.card:focus-visible {
  transform: translateY(-4px);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.card:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

.header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logoChip {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 48px;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
  flex-shrink: 0;
  padding: 6px 8px;
}

.logoChip svg {
  width: 32px;
  height: 32px;
  color: #ff6a00; /* Credly brand orange */
}

.logoChip img {
  max-width: 100%;
  max-height: 32px;
  object-fit: contain;
}

.platform {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.blurb {
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
  font-size: 0.98rem;
  flex-grow: 1;
}

.cta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  align-self: flex-start;
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-md);
  background: var(--color-surface-2);
  border: 1px solid var(--color-primary);
  color: var(--color-text);
  font-size: 0.95rem;
  font-weight: 500;
  transition: background var(--motion-fast);
}

.card:hover .cta,
.card:focus-visible .cta {
  background: var(--color-primary);
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .cta {
    transition: none;
  }
  .card:hover,
  .card:focus-visible {
    transform: none;
  }
}
```

- [ ] **Step 2: Verify the file is syntactically valid**

```bash
npm run lint -- src/components/About/Credentials.module.css 2>&1 | tail -20
```

ESLint may not lint .css files — that's fine. The real syntax check happens during `npm run build` in Task 6.

- [ ] **Step 3: Review checkpoint**

Tell the user: "CSS module created. Uses tokens throughout, hover matches `.iconCard` pattern, white logo chip for brand color safety, reduced-motion respected. Ready to review and stage."

Wait for go-ahead.

---

## Task 4: Create the Credentials component

**Files:**

- Create: `src/components/About/Credentials.jsx`

- [ ] **Step 1: Create the component**

Create `src/components/About/Credentials.jsx` with this exact content:

```jsx
import { HiOutlineExternalLink } from 'react-icons/hi';
import { CREDENTIALS } from './credentials.config.js';
import styles from './Credentials.module.css';

function Logo({ logo, platform }) {
  if (logo.kind === 'icon') {
    const Icon = logo.Component;
    return <Icon aria-hidden="true" />;
  }
  return <img src={logo.src} alt={logo.alt} loading="lazy" decoding="async" />;
}

export default function Credentials() {
  return (
    <div className={styles.section}>
      <ul className={styles.grid}>
        {CREDENTIALS.map(({ id, platform, url, logo, blurb, cta }) => (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${platform} wallet — opens in a new tab`}
              className={styles.card}
            >
              <div className={styles.header}>
                <div className={styles.logoChip}>
                  <Logo logo={logo} platform={platform} />
                </div>
                <h3 className={styles.platform}>{platform}</h3>
              </div>
              <p className={styles.blurb}>{blurb}</p>
              <span className={styles.cta}>
                {cta}
                <HiOutlineExternalLink aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

Notes:

- `<ul>/<li>` wrapping is intentional — assistive tech announces "list, 2 items" which helps quick scans.
- `Logo` is a tiny local helper, not exported. Keeps the discriminator logic out of the main JSX.
- No PropTypes / JSDoc here because CLAUDE.md says "Use JSDoc for typed props" but the existing About components don't, and the consumer surface is one prop-less default export. Following the local pattern.

- [ ] **Step 2: Lint**

```bash
npm run lint -- src/components/About/Credentials.jsx
```

Expected: zero errors, zero warnings.

- [ ] **Step 3: Review checkpoint**

Tell the user: "Component created. `<ul>/<li>` list semantics, single `<a>` per card (no nested interactives), `aria-label` notes new-tab behaviour, lazy image. Ready to review and stage."

Wait for go-ahead.

---

## Task 5: Wire Credentials into About.jsx

**Files:**

- Modify: `src/components/About/About.jsx` (add import on line ~7 area; add JSX between Toolstack and Testimonials)

- [ ] **Step 1: Read the current About.jsx to confirm line numbers haven't drifted**

```bash
cat src/components/About/About.jsx
```

Confirm the structure is still:

1. Imports
2. `Github` lazy import
3. `About` default export with `Toolstack` rendered, then `Testimonials`, then `Suspense > Github`

- [ ] **Step 2: Add the import**

In `src/components/About/About.jsx`, add this import line **alongside the other named imports** (between the `Toolstack` import and the `styles` import — pick whatever spot keeps the imports alphabetical-ish per file convention):

```jsx
import Credentials from './Credentials.jsx';
```

- [ ] **Step 3: Add the heading + component**

In `src/components/About/About.jsx`, between the existing `<Toolstack />` block and `<Testimonials />`, insert:

```jsx
        <h2 className={styles.heading}>
          <strong className={styles.accent}>Credentials</strong> &amp; Certifications
        </h2>
        <Credentials />

```

After the edit, the JSX flow inside `<div className={styles.container}>` should read: intro → Timeline → Skillset heading + Techstack → Tools heading + Toolstack → **Credentials heading + Credentials** → Testimonials → Suspense + Github.

- [ ] **Step 4: Lint the modified file**

```bash
npm run lint -- src/components/About/About.jsx
```

Expected: zero errors.

- [ ] **Step 5: Review checkpoint**

Tell the user: "About.jsx now renders the Credentials section between Tools and Testimonials. Ready to review and stage."

Wait for go-ahead.

---

## Task 6: Quality gates + visual smoke test

**Files:** None (verification only).

- [ ] **Step 1: Full lint pass**

```bash
npm run lint
```

Expected: exits 0 with no errors and no warnings (`--max-warnings 0` is configured).

If anything fails: report the exact ESLint output to the user. Do not silently fix unrelated warnings.

- [ ] **Step 2: Prettier check**

```bash
npm run format
```

Expected: writes files in-place. If diffs appear in unrelated files, surface them — don't proceed without user awareness.

- [ ] **Step 3: Production build**

```bash
npm run build
```

Expected: completes with zero warnings (CLAUDE.md gate).

If the build fails or warns, report the full output. Common causes to check first:

- CSS module class name typo (compiler tolerates this; runtime shows undefined styling)
- Missing import
- Asset path wrong (Vite will fail loudly)

- [ ] **Step 4: Dev server smoke check**

Start the dev server:

```bash
npm run dev
```

Tell the user: "Dev server is running. Please open the URL it prints (usually http://localhost:5173/about) and verify this checklist:

- [ ] Two cards visible between Tools and Testimonials
- [ ] Credly card: orange `C` logo on white chip + 'Credly' heading
- [ ] Accredible card: purple/black wordmark logo on white chip + 'Accredible' heading
- [ ] Both blurbs render and read as expected
- [ ] Hover on a card: subtle lift, border turns indigo, CTA fills with indigo
- [ ] Tab through with keyboard: focus ring is visible on each card
- [ ] Click each card: opens the right wallet URL in a **new tab**
- [ ] Resize to mobile (≤ ~600px or DevTools 375px preset): cards stack vertically
- [ ] DevTools → Rendering → emulate `prefers-reduced-motion: reduce` → cards no longer lift on hover but border/CTA color still change

If anything is off, capture a screenshot or describe the symptom and I'll investigate."

- [ ] **Step 5: Stop the dev server**

Once the user confirms the visual checks pass, stop the dev server (Ctrl+C in the terminal running it).

- [ ] **Step 6: Final review checkpoint**

Tell the user:

> "All quality gates pass and visual checks confirmed. Files changed:
>
> - `src/Assets/accredible-logo.png` (new)
> - `src/components/About/credentials.config.js` (new)
> - `src/components/About/Credentials.module.css` (new)
> - `src/components/About/Credentials.jsx` (new)
> - `src/components/About/About.jsx` (modified)
>
> Plus the spec + plan docs already in `docs/superpowers/`. Ready for your review and commit on `feat/credentials`."

---

## Self-review checks performed

1. **Spec coverage** — Every spec section maps to a task:
   - Placement → Task 5
   - Files → Tasks 1–5
   - Config shape → Task 2
   - Per-card anatomy & logo chip → Tasks 3–4
   - Interactions table → Task 3 CSS
   - Responsive grid → Task 3 (`auto-fit, minmax(280px, 1fr)`)
   - Accessibility (single `<a>`, aria-label, alt="", reduced-motion) → Tasks 3–4
   - Quality gates → Task 6

2. **Placeholder scan** — No TBDs, no "implement error handling", every step has either complete code or an exact command.

3. **Type/name consistency** — Config key `Component` is used in Credentials.jsx as `logo.Component`. Image fields `src`/`alt` used consistently. CSS class names (`.section`, `.grid`, `.card`, `.header`, `.logoChip`, `.platform`, `.blurb`, `.cta`) match between the CSS module and the JSX consumer. The `logo.kind` discriminator (`'icon'` / `'image'`) is consistent between config and component.

4. **Out-of-scope guardrails** — No tasks touch Testimonials, Timeline, tokens, or unrelated files. No new packages installed.

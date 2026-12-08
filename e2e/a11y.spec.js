/**
 * Automated WCAG 2.2 AA checks (axe-core) on every page, both themes, every
 * viewport. Locks in the Lighthouse accessibility 100.
 * Reduced motion so reveal/entry animations can't be caught mid-flight.
 */
import AxeBuilder from '@axe-core/playwright';
import { ROUTES } from '../src/routes.js';
import { expect, test } from './fixtures.js';

test.use({ reducedMotion: 'reduce' });

const PAGES = [...ROUTES.map((r) => r.path), '/does-not-exist'];

for (const path of PAGES)
  for (const theme of ['dark', 'light'])
    test(`a11y: ${path} (${theme})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('dv-theme', t), theme);
      await page.goto(path);
      await expect(page.locator('main h1, main h2').first()).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        // Third-party booking iframe (Cal.com) isn't ours to fix.
        .exclude('iframe')
        .analyze();
      const summary = violations.map(
        (v) =>
          `${v.id} (${v.impact}): ${v.nodes
            .map((n) => n.target.join(' '))
            .slice(0, 3)
            .join(' | ')}`
      );
      expect(summary).toEqual([]);
    });

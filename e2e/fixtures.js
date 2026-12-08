import { test as base, expect } from '@playwright/test';

/**
 * Every test runs offline (only localhost is reachable, so third parties like
 * GitHub, Cal.com or Formspree can't make tests flaky) and fails on any
 * uncaught page error or console error from our own code.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    const problems = [];
    await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
    // Lead forms: pretend Formspree accepted the submission.
    await page.route(/formspree\.io/, (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
    );
    // Vercel analytics scripts only exist on Vercel itself.
    await page.route('**/_vercel/**', (route) => route.fulfill({ status: 204, body: '' }));
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('console', (m) => {
      if (m.type() !== 'error') return;
      const text = m.text();
      if (/net::ERR_FAILED|Failed to load resource/.test(text)) return; // blocked third parties
      problems.push(`console: ${text}`);
    });
    await use(page);
    expect(problems, 'browser errors').toEqual([]);
  },
});

export { expect };

/** Fails if the page scrolls sideways (broken mobile layout). */
export async function expectNoHorizontalOverflow(page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);
}

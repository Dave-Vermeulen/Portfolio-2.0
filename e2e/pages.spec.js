import { ROUTE_META, NOT_FOUND_META, SITE_URL } from '../src/data/seo.js';
import { expect, expectNoHorizontalOverflow, test } from './fixtures.js';

for (const [path, meta] of Object.entries(ROUTE_META)) {
  test.describe(`page ${path}`, () => {
    for (const theme of ['dark', 'light']) {
      test(`renders cleanly (${theme})`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('dv-theme', t), theme);
        await page.goto(path);
        await expect(page.locator('h1').first()).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await expect(page).toHaveTitle(meta.title);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute(
          'content',
          meta.description
        );
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          'href',
          path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
        );
        await expectNoHorizontalOverflow(page);
      });
    }
  });
}

test('unknown URL shows the 404 page and is noindex', async ({ page }) => {
  await page.goto('/definitely-not-a-page');
  await expect(page.getByRole('heading', { level: 1, name: '404' })).toBeVisible();
  await expect(page).toHaveTitle(NOT_FOUND_META.title);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test('skip link jumps to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.locator(':focus');
  await expect(skip).toHaveAttribute('href', '#main');
  await skip.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

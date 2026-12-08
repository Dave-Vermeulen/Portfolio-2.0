// Can't import src/data/projects.js here (it imports .webp), so assert on
// the rendered page; the data rules are unit-tested in projects.test.js.
import { expect, expectNoHorizontalOverflow, test } from './fixtures.js';

test('real work first, status pills, safe live links, notes', async ({ page }) => {
  await page.goto('/project');
  const first = page.locator('main article').first();
  await expect(first.getByRole('heading', { level: 2 })).toHaveText('BhaiOnline');
  await expect(first).toContainText('Production');
  await expect(page.locator('main article').last()).toContainText('Learning project');

  const live = page.getByRole('link', { name: 'Live site: BhaiOnline' });
  await expect(live).toHaveAttribute('href', /^https:\/\//);
  await expect(live).toHaveAttribute('rel', /noopener/);
  await expect(page.getByText('Public demo coming soon')).toBeVisible();
  await expect(page.getByText('New site launching soon')).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test('tag filter narrows the list', async ({ page }) => {
  await page.goto('/project');
  const all = await page.locator('main article').count();
  await page.getByRole('tab', { name: 'E-commerce' }).click();
  await expect(page.locator('main article')).toHaveCount(1);
  expect(all).toBeGreaterThan(1);
});

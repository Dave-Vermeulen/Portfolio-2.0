import { QUOTES } from '../src/data/quotes.js';
import { TIMELINE } from '../src/data/profile.js';
import { expect, test } from './fixtures.js';

test('About: a sourced quote shows, and shuffling picks a different one', async ({ page }) => {
  await page.goto('/about');
  const figure = page
    .locator('figure')
    .filter({ has: page.getByRole('button', { name: /Another quote/ }) });
  const text = async () =>
    (await figure.locator('blockquote').innerText()).replace(/[“”]/g, '').trim();
  const first = await text();
  const quote = QUOTES.find((q) => q.text === first);
  expect(quote, `"${first}" should come from data/quotes.js`).toBeDefined();
  await expect(figure.locator('cite')).toHaveText(quote.source);
  await figure.getByRole('button', { name: /Another quote/ }).click();
  await expect.poll(text).not.toBe(first);
});

test('About: experience timeline shows every entry and its sub-items', async ({ page }) => {
  await page.goto('/about');
  for (const entry of TIMELINE) {
    await expect(page.getByText(entry.title, { exact: true })).toBeVisible();
    for (const item of entry.items ?? [])
      await expect(page.getByText(item.replaceAll('**', ''))).toBeVisible();
  }
});

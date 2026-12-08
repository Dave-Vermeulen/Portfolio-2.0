import { expect, expectNoHorizontalOverflow, test } from './fixtures.js';

test('estimator: full flow from product card to quote sheet', async ({ page }) => {
  await page.goto('/services');
  await page.getByRole('button', { name: 'Add to estimate: WhatsApp NLP Engine' }).click();

  // Step 1 — problem (empty submit is rejected)
  await page.getByRole('button', { name: 'Next →' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
  await page
    .getByLabel('Describe the problem')
    .fill('Orders arrive on WhatsApp and we lose track of them.');
  await page.getByText('Retail / e-commerce').click();
  await page.getByRole('button', { name: 'Next →' }).click();

  // Step 2 — pick
  await page.getByRole('checkbox', { name: /Trichome Dispensary OS/ }).check();
  await page.getByRole('checkbox', { name: /Full-Stack Web App/ }).check();
  await page.getByRole('button', { name: 'Next →' }).click();

  // Step 3 — size
  await page.getByLabel('Branches or facilities').fill('3');
  await page.getByText('Yes, first project').click();
  await page.getByText('Growth').click();
  await expect(page.getByLabel('Running estimate')).toContainText('R');
  await page.getByRole('button', { name: 'Next →' }).click();

  // Step 4 — details (empty submit focuses the first invalid field)
  await page.getByRole('button', { name: 'See my estimate →' }).click();
  await expect(page.getByLabel(/Your name/)).toBeFocused();
  await page.getByLabel(/Your name/).fill('Test Client');
  await page.getByLabel(/^Email/).fill('client@example.co.za');
  await page.getByLabel(/Company/).fill('Example Traders');
  await page.getByRole('checkbox', { name: /I agree/ }).check();
  await page.getByRole('button', { name: 'See my estimate →' }).click();

  // Step 5 — quote sheet with the agreed total
  await expect(page.getByText('Print / save as PDF')).toBeVisible();
  await expect(page.locator('main')).toContainText('64\u00a0584');
  await expectNoHorizontalOverflow(page);
});

test('estimator: if sending fails, the quote still shows with send-it-yourself links', async ({
  page,
}) => {
  await page.route(/formspree\.io/, (route) => route.fulfill({ status: 500, body: 'down' }));
  await page.goto('/services');
  await page.getByRole('button', { name: 'Add to estimate: WhatsApp NLP Engine' }).click();
  await page
    .getByLabel('Describe the problem')
    .fill('Orders arrive on WhatsApp and we lose track of them.');
  await page.getByText('Retail / e-commerce').click();
  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByText('Growth').click();
  await page.getByRole('button', { name: 'Next →' }).click();
  await page.getByLabel(/Your name/).fill('Test Client');
  await page.getByLabel(/^Email/).fill('client@example.co.za');
  await page.getByRole('checkbox', { name: /I agree/ }).check();
  await page.getByRole('button', { name: 'See my estimate →' }).click();

  await expect(page.getByText('Print / save as PDF')).toBeVisible();
  const notice = page.getByRole('alert').filter({ hasText: 'didn’t reach me' });
  await expect(notice).toBeVisible();
  await expect(notice.getByRole('link', { name: 'Email it to me' })).toHaveAttribute(
    'href',
    /^mailto:vermeulend002@gmail\.com\?subject=Portfolio%20quote%20DV-/
  );
  await expect(notice.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute(
    'href',
    /^https:\/\/wa\.me\/27606169909\?text=/
  );
});

test('prices are hidden until an item is added to the estimate', async ({ page }) => {
  await page.goto('/services');
  const main = page.locator('main');
  await expect(main.getByText(/R\s?\d/)).toHaveCount(0);
  const card = page.locator('article').filter({ hasText: 'WhatsApp NLP Engine' }).first();
  await card.getByRole('button', { name: 'Add to estimate: WhatsApp NLP Engine' }).click();
  await expect(card.getByText(/^From R/)).toBeVisible();
  // Other cards stay price-free.
  const other = page.locator('article').filter({ hasText: 'MedTech Dash' }).first();
  await expect(other.getByText(/^From R/)).toHaveCount(0);
});

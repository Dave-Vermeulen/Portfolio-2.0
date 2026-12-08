import { expect, test } from './fixtures.js';

test('booking form: empty submit shows errors and focuses the first field', async ({ page }) => {
  await page.goto('/contact');
  const form = page.locator('form').filter({ has: page.locator('#bk-name') });
  await form.locator('button[type="submit"]').click();
  await expect(page.getByText('Please enter your first name.')).toBeVisible();
  await expect(page.locator('#bk-name')).toBeFocused();
  await expect(page.locator('#bk-name')).toHaveAttribute('aria-invalid', 'true');
});

test('booking form: bad email is rejected', async ({ page }) => {
  await page.goto('/contact');
  await page.locator('#bk-email').fill('not-an-email');
  await page.locator('#bk-email').blur();
  await expect(page.getByText('Please enter a valid email address.')).toBeVisible();
});

// Regression: a stale error vanishing on blur shifted the button mid-tap at 320px.
test('booking form: fix errors after an empty submit, then submit in one tap', async ({ page }) => {
  await page.goto('/contact');
  const submit = page
    .locator('form')
    .filter({ has: page.locator('#bk-name') })
    .locator('button[type="submit"]');
  await submit.click();
  await page.locator('#bk-name').fill('Test');
  await page.locator('#bk-surname').fill('Client');
  await page.locator('#bk-email').fill('client@example.co.za');
  await page.locator('#bk-phone').fill('+27821234567');
  await page.locator('#bk-occupation').selectOption('employed');
  await submit.click();
  await expect(page.locator('#bk-name')).toHaveCount(0);
});

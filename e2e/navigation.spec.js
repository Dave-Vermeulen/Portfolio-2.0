import { ROUTE_META } from '../src/data/seo.js';
import { expect, test } from './fixtures.js';

const NAV = [
  ['About', '/about'],
  ['Projects', '/project'],
  ['Resume', '/resume'],
  ['Services', '/services'],
  ['Contact', '/contact'],
  ['Home', '/'],
];

test('primary nav reaches every page and updates the title', async ({ page, viewport }) => {
  test.slow(); // walks 6 lazy-loaded routes: needs more than the default budget under load
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  for (const [label, path] of NAV) {
    if (viewport.width < 992) await nav.getByRole('button', { name: 'Toggle menu' }).click();
    await nav.getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(path === '/' ? /\/$/ : new RegExp(`${path}$`));
    await expect(page).toHaveTitle(ROUTE_META[path].title);
    await expect(nav.getByRole('link', { name: label, exact: true })).toHaveAttribute(
      'aria-current',
      'page'
    );
  }
});

test('theme toggle switches and remembers the theme', async ({ page, viewport }) => {
  await page.goto('/');
  if (viewport.width < 992) await page.getByRole('button', { name: 'Toggle menu' }).click();
  const html = page.locator('html');
  const before = await html.getAttribute('data-theme');
  await page.getByRole('button', { name: /theme/i }).first().click();
  await expect(html).not.toHaveAttribute('data-theme', before);
  const after = await html.getAttribute('data-theme');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', after);
  // Toggling back works without a reload (one shared theme store).
  if (viewport.width < 992) await page.getByRole('button', { name: 'Toggle menu' }).click();
  await page.getByRole('button', { name: /theme/i }).first().click();
  await expect(html).toHaveAttribute('data-theme', before);
});

test('WhatsApp is one tap away from the footer, home and contact', async ({ page }) => {
  const wa = /^https:\/\/wa\.me\/27606169909/;
  await page.goto('/');
  await expect(page.locator('footer').getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
    'href',
    wa
  );
  await expect(page.locator('main').getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
    'href',
    wa
  );
  await page.goto('/contact');
  await expect(
    page
      .locator('main')
      .getByRole('link', { name: /WhatsApp/ })
      .first()
  ).toHaveAttribute('href', wa);
});

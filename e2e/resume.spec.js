import { CV_REQUEST_INTENTS, DEFAULT_LENS, RESUME_LENSES } from '../src/data/resume.js';
import { expect, expectNoHorizontalOverflow, test } from './fixtures.js';

const byLabel = (slug) => RESUME_LENSES.find((l) => l.slug === slug);

test('opens on the default lens with identity, experience and no PDFs', async ({ page }) => {
  await page.goto('/resume');
  await expect(page.getByRole('heading', { level: 1, name: 'Dawūd Vermeulen' })).toBeVisible();
  await expect(page.getByText('Technical Builder & Delivery Lead')).toBeVisible();
  const lens = byLabel(DEFAULT_LENS);
  await expect(page.getByRole('button', { name: lens.label })).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await expect(page.getByRole('heading', { level: 2, name: lens.title })).toBeVisible();
  await expect(page.getByText('References available on request.')).toBeVisible();
  await expect(page.locator('a[href$=".pdf"], a[download]')).toHaveCount(0);
  await expectNoHorizontalOverflow(page);
});

for (const lens of RESUME_LENSES) {
  test(`lens "${lens.label}" switches content and URL`, async ({ page }) => {
    await page.goto('/resume');
    await page.getByRole('button', { name: lens.label, exact: true }).click();
    await expect(page.getByRole('button', { name: lens.label, exact: true })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await expect(page.getByRole('heading', { level: 2, name: lens.title })).toBeVisible();
    await expect(page.getByText(lens.experience[0].bullets[0])).toBeVisible();
    if (lens.slug === DEFAULT_LENS) await expect(page).not.toHaveURL(/lens=/);
    else await expect(page).toHaveURL(new RegExp(`lens=${lens.slug}`));
  });
}

test('a ?lens link opens that view; unknown falls back to default', async ({ page }) => {
  const other = RESUME_LENSES.find((l) => l.slug !== DEFAULT_LENS);
  await page.goto(`/resume?lens=${other.slug}`);
  await expect(page.getByRole('heading', { level: 2, name: other.title })).toBeVisible();
  await page.goto('/resume?lens=nope');
  await expect(
    page.getByRole('heading', { level: 2, name: byLabel(DEFAULT_LENS).title })
  ).toBeVisible();
});

test.describe('CV request', () => {
  const fill = async (page) => {
    await page.getByLabel('Your name').fill('Test Recruiter');
    await page.getByLabel('Email').fill('recruiter@example.co.za');
    await page.getByLabel('What are you hiring for?').selectOption(CV_REQUEST_INTENTS[1]);
    await page.getByRole('checkbox', { name: /I agree/ }).check();
  };

  test('validates, then sends with intent and confirms', async ({ page }) => {
    let body;
    await page.route(/formspree\.io/, async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    });
    await page.goto('/resume');
    await page.getByRole('link', { name: 'Get the PDF' }).click();
    const submit = page.getByRole('button', { name: 'Email me the CV' });
    await submit.click();
    await expect(page.getByLabel('Your name')).toBeFocused();
    await expect(page.getByText('Please choose what you’re hiring for.')).toBeVisible();
    await fill(page);
    await submit.click();
    await expect(page.getByRole('status')).toContainText('recruiter@example.co.za');
    expect(body).toMatchObject({
      source: 'cv-request',
      intent: CV_REQUEST_INTENTS[1],
      _subject: `CV request (${CV_REQUEST_INTENTS[1]}) — Test Recruiter`,
    });
  });

  test('if sending fails, offers email and WhatsApp instead', async ({ page }) => {
    await page.route(/formspree\.io/, (route) => route.fulfill({ status: 500, body: 'down' }));
    await page.goto('/resume');
    await fill(page);
    await page.getByRole('button', { name: 'Email me the CV' }).click();
    const alert = page.getByRole('alert').filter({ hasText: 'didn’t send' });
    await expect(alert.getByRole('link', { name: 'Email me' })).toHaveAttribute(
      'href',
      /^mailto:vermeulend002@gmail\.com\?subject=CV%20request/
    );
    await expect(alert.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\/27606169909\?text=/
    );
  });
});

test('GO2TECH Africa links to its site', async ({ page }) => {
  await page.goto('/resume');
  const link = page.getByRole('link', { name: 'GO2TECH Africa' }).first();
  await expect(link).toHaveAttribute('href', 'https://go2tech.africa/');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

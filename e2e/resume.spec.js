import { RESUME_ROLES as RESUMES } from '../src/data/resumeRoles.js';
import { expect, test } from './fixtures.js';

const HAS_CV = RESUMES.length > 0;
const HAS_PICKER = RESUMES.length > 1;

test('no public CV yet: request panel with email and booking', async ({ page }) => {
  test.skip(HAS_CV, 'a public CV is published');
  await page.goto('/resume');
  await expect(page.getByRole('heading', { level: 1, name: 'Resume' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Email me for my CV' })).toHaveAttribute(
    'href',
    /^mailto:vermeulend002@gmail\.com\?subject=CV%20request$/
  );
  await page.getByRole('link', { name: 'Book a call' }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator('a[download]')).toHaveCount(0);
});

test.describe('published CV', () => {
  test.skip(!HAS_CV, 'no public CV yet');

  test('defaults to the first role with its preview, boxes reserved per page', async ({ page }) => {
    await page.goto('/resume');
    const [first] = RESUMES;
    if (HAS_PICKER) {
      await expect(page.getByRole('button', { name: first.label })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    } else {
      await expect(page.getByRole('group', { name: 'Choose a resume version' })).toHaveCount(0);
    }
    await expect(page.locator('[class*="pageBox"]')).toHaveCount(first.pages);
    await expect(page.getByRole('img', { name: `${first.label} CV, page 1` })).toBeVisible();
  });

  for (const r of RESUMES) {
    test(`role ${r.slug}: URL, download name and every page renders`, async ({ page }) => {
      await page.goto('/resume');
      if (HAS_PICKER) {
        await page.getByRole('button', { name: r.label, exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`role=${r.slug}`));
        await expect(page.getByRole('button', { name: r.label, exact: true })).toHaveAttribute(
          'aria-pressed',
          'true'
        );
      } else {
        await page.mouse.wheel(0, 200);
      }
      for (const link of await page.locator('a[download]').all()) {
        await expect(link).toHaveAttribute('download', r.filename);
      }
      // The viewer swaps in on first interaction; pages render as they scroll in.
      await expect(page.locator('[class*="pageBox"]')).toHaveCount(r.pages);
      const canvases = page.locator('[class*="pageBox"] canvas');
      await expect(async () => {
        await page.mouse.wheel(0, 600);
        await expect(canvases).toHaveCount(r.pages, { timeout: 1_000 });
      }).toPass({ timeout: 20_000 });
    });
  }

  test('unknown ?role falls back to the default resume', async ({ page }) => {
    test.skip(!HAS_PICKER, 'single CV: no picker');
    await page.goto('/resume?role=nope');
    await expect(page.getByRole('button', { name: RESUMES[0].label })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  // Regression: scrolling before the page listened used to leave the viewer unloaded.
  test('layout does not shift while the PDF viewer loads', async ({ page }) => {
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/resume');
    await expect(page.locator('[class*="pageBox"]').first()).toBeVisible();
    await page.mouse.wheel(0, 400);
    await expect(page.locator('[class*="pageBox"] canvas').first()).toBeVisible({
      timeout: 20_000,
    });
    expect(await page.evaluate(() => window.__cls)).toBeLessThan(0.05);
  });
});

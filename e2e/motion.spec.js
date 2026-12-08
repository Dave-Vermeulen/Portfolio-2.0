import { expect, test } from './fixtures.js';

const opacities = (page) =>
  page.$$eval('.reveal', (els) => els.map((e) => Number(getComputedStyle(e).opacity)));

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('all content is fully visible and nothing animates', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('.reveal').first()).toBeAttached();
    const els = await page.$$eval('.reveal', (all) =>
      all.map((e) => ({ o: getComputedStyle(e).opacity, a: getComputedStyle(e).animationName }))
    );
    expect(els.length).toBeGreaterThan(5);
    for (const { o, a } of els) {
      expect(o).toBe('1');
      expect(a).toBe('none');
    }
  });

  test('page navigation does not use view transitions', async ({ page }) => {
    await page.addInitScript(() => {
      window.__vt = 0;
      const orig = document.startViewTransition?.bind(document);
      if (orig)
        document.startViewTransition = (cb) => {
          window.__vt += 1;
          return orig(cb);
        };
    });
    await page.goto('/');
    await page.locator('footer a, main a[href^="/"]').first().isVisible();
    await page.evaluate(() => document.querySelector('a[href="/about"]').click());
    await expect(page).toHaveURL(/\/about$/);
    expect(await page.evaluate(() => window.__vt)).toBe(0);
  });
});

test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('scroll reveals never fade text (contrast stays AA)', async ({ page }) => {
    for (const path of ['/about', '/contact', '/project', '/services', '/resume']) {
      await page.goto(path);
      await expect(page.locator('.reveal').first()).toBeAttached();
      // Before scrolling (mid-reveal below the fold) and after.
      expect(Math.min(...(await opacities(page))), path).toBe(1);
      await page.mouse.wheel(0, 20_000);
      expect(Math.min(...(await opacities(page))), path).toBe(1);
    }
  });

  test('reveals settle in place once scrolled into view', async ({ page }) => {
    await page.goto('/about');
    const last = page.locator('.reveal').last();
    await last.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 20_000);
    await expect
      .poll(() => last.evaluate((e) => getComputedStyle(e).transform))
      .toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  });

  test('internal links navigate with a view transition into the real page', async ({ page }) => {
    await page.addInitScript(() => {
      window.__vt = 0;
      const orig = document.startViewTransition?.bind(document);
      if (orig)
        document.startViewTransition = (cb) => {
          window.__vt += 1;
          return orig(cb);
        };
    });
    await page.goto('/');
    const supported = await page.evaluate(() => 'startViewTransition' in document);
    await page.evaluate(() => document.querySelector('a[href="/resume"]').click());
    await expect(page).toHaveURL(/\/resume$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Dawūd Vermeulen' })).toBeVisible();
    if (supported) expect(await page.evaluate(() => window.__vt)).toBe(1);
    // Back button still works (router history intact).
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
  });
});

test('closed mobile menu is not reachable by keyboard', async ({ page, viewport }) => {
  test.skip(viewport.width > 768, 'mobile menu only');
  await page.goto('/');
  const link = page.locator('#primary-menu a[href="/about"]');
  await expect(link).toBeHidden();
  await page.getByRole('button', { name: 'Toggle menu' }).click();
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(link).toBeHidden();
});

test('view-transition names are unique on every page', async ({ page }) => {
  for (const path of ['/', '/about', '/project', '/resume', '/services', '/contact', '/nope']) {
    await page.goto(path);
    await expect(page.locator('main')).not.toBeEmpty();
    const dupes = await page.evaluate(() => {
      const seen = {};
      for (const el of document.querySelectorAll('*')) {
        const n = getComputedStyle(el).viewTransitionName;
        if (n && n !== 'none') seen[n] = (seen[n] ?? 0) + 1;
      }
      return Object.entries(seen).filter(([, c]) => c > 1);
    });
    expect(dupes, path).toEqual([]);
  }
});

test.describe('rapid navigation', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('two quick clicks: no errors, and the last click wins', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      document.querySelector('a[href="/about"]').click();
      document.querySelector('a[href="/contact"]').click();
    });
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('talk');
    // Another burst while a transition may still be running.
    await page.evaluate(() => {
      document.querySelector('a[href="/resume"]').click();
      setTimeout(() => document.querySelector('a[href="/services"]').click(), 30);
    });
    await expect(page).toHaveURL(/\/services$/);
  });
});

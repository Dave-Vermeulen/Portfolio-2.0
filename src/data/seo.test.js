/** Keeps per-route SEO complete and in step with the routes and sitemap. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ROUTES } from '../routes.js';
import { ROUTE_META, SITE_URL } from './seo.js';

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const routes = ROUTES.map((r) => r.path);

describe('per-route SEO', () => {
  it('every route in src/routes.js has meta and a sitemap entry', () => {
    expect(routes.length).toBeGreaterThan(4);
    expect(Object.keys(ROUTE_META).sort()).toEqual([...routes].sort());
    for (const r of routes) {
      expect(ROUTE_META[r], `ROUTE_META missing ${r}`).toBeDefined();
      expect(sitemap, `sitemap missing ${r}`).toContain(`<loc>${SITE_URL}${r}</loc>`);
    }
  });

  it('titles and descriptions are unique and a sensible length', () => {
    const metas = Object.values(ROUTE_META);
    expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
    expect(new Set(metas.map((m) => m.description)).size).toBe(metas.length);
    for (const { title, description } of metas) {
      expect(title).toContain('Dawūd Vermeulen');
      expect(title.length, title).toBeLessThanOrEqual(80);
      expect(description.length, description).toBeGreaterThanOrEqual(70);
      expect(description.length, description).toBeLessThanOrEqual(200);
    }
  });
});

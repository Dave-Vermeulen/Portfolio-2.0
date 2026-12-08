/** Keeps per-route SEO complete and in step with the routes and sitemap. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ROUTE_META, SITE_URL } from './seo.js';

const app = readFileSync('src/App.jsx', 'utf8');
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const routes = [...app.matchAll(/<Route path="([^"*]+)"/g)].map((m) => m[1]);

describe('per-route SEO', () => {
  it('every route in App.jsx has meta and a sitemap entry', () => {
    expect(routes.length).toBeGreaterThan(4);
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

  it('index.html home meta matches ROUTE_META["/"] for no-JS crawlers', () => {
    const html = readFileSync('index.html', 'utf8').replaceAll('&amp;', '&');
    expect(html).toContain(`<title>${ROUTE_META['/'].title}</title>`);
    expect(html.replace(/\s+/g, ' ')).toContain(ROUTE_META['/'].description);
  });
});

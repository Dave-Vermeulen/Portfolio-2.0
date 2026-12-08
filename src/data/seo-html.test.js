/** index.html meta + JSON-LD are generated from src/data at build time. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderSeoHtml } from '../../scripts/seo-html.js';
import { IDENTITY, PROFILES } from './identity.js';
import { ROUTE_META } from './seo.js';

const html = renderSeoHtml(readFileSync('index.html', 'utf8'));
const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) =>
  JSON.parse(m[1])
);

describe('generated index.html SEO', () => {
  it('carries the home title and description', () => {
    const unescaped = html.replaceAll('&amp;', '&');
    expect(unescaped).toContain(`<title>${ROUTE_META['/'].title}</title>`);
    expect(unescaped).toContain(`content="${ROUTE_META['/'].description}"`);
  });

  it('has a valid Person with the current headline and profiles', () => {
    const person = ld.find((o) => o['@type'] === 'ProfilePage').mainEntity;
    expect(person.name).toBe(IDENTITY.name);
    expect(person.jobTitle).toBe(IDENTITY.headline);
    expect(person.sameAs).toContain(PROFILES.find((p) => p.key === 'linkedin').href);
    expect(JSON.stringify(person)).not.toMatch(/acqui|open mosque|wynberg/i);
  });

  it('leaves no placeholders behind', () => {
    expect(html).not.toContain('<!-- seo:');
  });
});

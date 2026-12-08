/**
 * One source of truth: contact details, profile URLs, new-tab links and
 * network calls each live in exactly one module (spec 2026-12-08-site-alignment).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONTACT, PROFILES, calLink, mailtoLink, whatsappLink } from './identity.js';

const files = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : /\.(jsx?|html|css)$/.test(n) ? [p] : [];
  });
const SOURCES = [...files('src'), 'index.html']
  .filter((p) => !p.endsWith('.test.js'))
  .map((p) => [p.replaceAll('\\', '/'), readFileSync(p, 'utf8')]);

const onlyIn = (needle, allowed) =>
  SOURCES.filter(([p, s]) => s.includes(needle) && !allowed.includes(p)).map(([p]) => p);

describe('single source of truth', () => {
  it('contact details and profile URLs appear only in identity.js', () => {
    const needles = [
      CONTACT.email,
      CONTACT.phoneTel,
      CONTACT.phoneDisplay,
      CONTACT.whatsapp,
      'cal.com/',
      ...PROFILES.map((p) => p.href.replace(/\/$/, '')),
    ];
    for (const n of needles) expect(onlyIn(n, ['src/data/identity.js']), n).toEqual([]);
  });

  it('new-tab links go through ExternalLink (rel=noopener noreferrer)', () => {
    expect(onlyIn('target="_blank"', ['src/components/ExternalLink.jsx'])).toEqual([]);
    expect(onlyIn("target: '_blank'", ['src/components/ExternalLink.jsx'])).toEqual([]);
  });

  it('leads leave the site only via lib/formspree.js', () => {
    expect(onlyIn('fetch(', ['src/lib/formspree.js'])).toEqual([]);
    expect(onlyIn('VITE_FORMSPREE_ENDPOINT', ['src/lib/formspree.js'])).toEqual([]);
  });
});

describe('profile lookups', () => {
  it('every profile a component asks for exists and has an icon', () => {
    const keys = PROFILES.map((p) => p.key);
    const icons = readFileSync('src/components/profileIcons.js', 'utf8');
    const asked = SOURCES.flatMap(([, s]) => [
      ...[...s.matchAll(/profiles\(\[([^\]]*)\]\)/g)].flatMap((m) => m[1].match(/'[\w-]+'/g) ?? []),
      ...[...s.matchAll(/profile\('([\w-]+)'\)/g)].map((m) => `'${m[1]}'`),
    ]).map((k) => k.slice(1, -1));
    expect(asked.length).toBeGreaterThan(5);
    for (const k of new Set(asked)) {
      expect(keys, `PROFILES has no "${k}"`).toContain(k);
      expect(icons, `profileIcons.js has no icon for "${k}"`).toMatch(new RegExp(`\\b${k}: `));
    }
  });
});

describe('link helpers', () => {
  it('encode parameters and skip empty ones', () => {
    expect(mailtoLink()).toBe(`mailto:${CONTACT.email}`);
    expect(mailtoLink({ subject: 'Hi & bye' })).toBe(
      `mailto:${CONTACT.email}?subject=Hi%20%26%20bye`
    );
    expect(whatsappLink('a b')).toBe(`https://wa.me/${CONTACT.whatsapp}?text=a%20b`);
    expect(calLink('coffee', { name: 'T', email: '' })).toMatch(
      /^https:\/\/cal\.com\/[\w/-]+\?name=T$/
    );
  });
});

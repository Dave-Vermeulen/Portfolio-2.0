/** The web resume is public: complete per lens, no private or banned content. */
import { describe, expect, it } from 'vitest';
import { CONTACT } from './identity.js';
import * as resume from './resume.js';

const text = JSON.stringify(resume);
const BANNED = /open mosque|open youth|hotdeskza|wynberg|acqui/i;

describe('web resume data', () => {
  it('has 3 complete lenses and a valid default', () => {
    expect(resume.RESUME_LENSES).toHaveLength(3);
    expect(resume.RESUME_LENSES.map((l) => l.slug)).toContain(resume.DEFAULT_LENS);
    for (const l of resume.RESUME_LENSES) {
      expect(l.summary.length, l.slug).toBeGreaterThan(100);
      expect(l.capabilities.length, l.slug).toBeGreaterThanOrEqual(3);
      expect(l.experience.length, l.slug).toBeGreaterThanOrEqual(3);
      for (const r of l.experience) expect(r.bullets.length, r.role).toBeGreaterThan(0);
    }
  });

  it('uses the agreed facts', () => {
    expect(text).toContain('GO2TECH Africa (2025 – Present) & MYinc (2026 – Present)');
    for (const l of resume.RESUME_LENSES)
      expect(
        l.experience.some((r) => r.role.startsWith('Co-founder & CTO')),
        l.slug
      ).toBe(true);
    expect(text).toContain('Co-founder & CTO');
    expect(text).not.toMatch(/couchdb|pouchdb/i); // Tech Genius is PostgreSQL + Drizzle
  });

  it('contains no referees, other people’s contacts or banned references', () => {
    expect(text).not.toMatch(BANNED);
    expect(text).not.toMatch(/references:/i);
    const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
    expect(emails.filter((e) => e !== CONTACT.email)).toEqual([]);
    expect(text).not.toMatch(/\+27\s?\d/); // phone numbers live only in CONTACT
  });
});

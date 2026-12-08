import { describe, expect, it } from 'vitest';
import { PROJECT_STATUS, PROJECTS } from './projects.js';

const ORDER = Object.keys(PROJECT_STATUS);

describe('projects', () => {
  it('every project has a valid status, unique slug and the basics', () => {
    expect(new Set(PROJECTS.map((p) => p.slug)).size).toBe(PROJECTS.length);
    for (const p of PROJECTS) {
      expect(ORDER, p.slug).toContain(p.status);
      expect(p.title && p.description && p.tags.length, p.slug).toBeTruthy();
    }
  });

  it('production and client work come before learning projects', () => {
    const ranks = PROJECTS.map((p) => (p.status === 'learning' ? 1 : 0));
    expect(ranks).toEqual([...ranks].sort());
  });

  it('live projects either link somewhere or say why not', () => {
    for (const p of PROJECTS.filter((x) => x.status !== 'learning'))
      expect(Boolean(p.demoLink || p.note), p.slug).toBe(true);
  });

  it('links are https', () => {
    for (const p of PROJECTS)
      for (const l of [p.demoLink, p.ghLink].filter(Boolean))
        expect(l, p.slug).toMatch(/^https:\/\//);
  });
});

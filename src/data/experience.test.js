/** Facts stay consistent: one set of numbers and dates across all copy. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ALLOWED_PERCENTAGES, EMPLOYERS, METRICS } from './experience.js';
import * as profile from './profile.js';
import * as projects from './projects.js';
import * as resume from './resume.js';
import { ROUTE_META } from './seo.js';

const COPY = JSON.stringify({ profile, resume, ROUTE_META, projects });
const SERVICES = readFileSync('src/data/catalog.js', 'utf8');

describe('facts', () => {
  it('only confirmed percentages appear in copy', () => {
    const found = new Set(COPY.match(/\d+(?:\.\d+)?%/g));
    for (const p of found) expect(ALLOWED_PERCENTAGES, p).toContain(p);
  });

  it('superseded figures never come back', () => {
    // 2026-12-08: 40% (not 60%); cleanup is per run (not per sprint/week).
    expect(COPY).not.toMatch(/over 60%|60% |per sprint|per week|2 to 3 hours/i);
    expect(COPY + SERVICES).not.toMatch(/couchdb at tech genius/i);
  });

  it('every resume lens and the timeline use the shared employer periods', () => {
    const periods = Object.values(EMPLOYERS).map((e) => e.period);
    for (const lens of resume.RESUME_LENSES)
      for (const r of lens.experience)
        expect(periods, `${lens.slug}: ${r.role}`).toContain(r.period);
    for (const t of profile.TIMELINE.filter((t) => t.year))
      expect(periods, t.title).toContain(t.year);
  });

  it('headline numbers are used', () => {
    for (const k of ['e2eSuites', 'releaseGain', 'gmv', 'cleanupGain'])
      expect(COPY, k).toContain(METRICS[k]);
  });
});

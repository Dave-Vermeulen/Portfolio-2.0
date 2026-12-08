import { describe, expect, it } from 'vitest';
import { QUOTES } from './quotes.js';

describe('QUOTES', () => {
  it('has enough quotes to rotate', () => {
    expect(QUOTES.length).toBeGreaterThanOrEqual(5);
  });

  it.each(QUOTES)('"$author" has text, author and a source', (q) => {
    expect(q.text.trim().length).toBeGreaterThan(10);
    expect(q.author.trim()).not.toBe('');
    expect(q.source.trim(), 'every quote needs a checkable source').not.toBe('');
  });

  it('has no duplicates and no Dr. Seuss (retired)', () => {
    expect(new Set(QUOTES.map((q) => q.text)).size).toBe(QUOTES.length);
    expect(QUOTES.some((q) => /seuss/i.test(q.author))).toBe(false);
  });
});

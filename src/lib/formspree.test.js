import { describe, expect, it } from 'vitest';
import { isValidEndpoint } from './formspree.js';

describe('isValidEndpoint', () => {
  it('accepts only https Formspree form URLs', () => {
    expect(isValidEndpoint('https://formspree.io/f/abc123')).toBe(true);
    for (const bad of [
      undefined,
      '',
      'https://formspree.io/f/REPLACE ME',
      'http://formspree.io/f/abc',
      'https://evil.example/f/abc',
      'https://formspree.io.evil.example/f/abc',
      'https://formspree.io/f/abc?next=https://evil.example',
    ])
      expect(isValidEndpoint(bad), String(bad)).toBe(false);
  });
});

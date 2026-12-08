/** Copy rules from Dawūd: no banned names, every stack icon resolves. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as profile from './profile.js';

const BANNED = /open mosque|open youth|hotdeskza|wynberg|acqui|\[cite/i;

describe('profile copy', () => {
  it('contains none of the banned references', () => {
    expect(JSON.stringify(profile)).not.toMatch(BANNED);
    expect(readFileSync('index.html', 'utf8')).not.toMatch(BANNED);
  });

  it('every TECH_STACK icon key exists in StackTools', () => {
    const src = readFileSync('src/components/About/StackTools.jsx', 'utf8');
    for (const { items } of profile.TECH_STACK) {
      for (const { label, icon } of items) {
        expect(src, `${label} → ${icon}`).toMatch(new RegExp(`\\b${icon}: `));
      }
    }
  });
});

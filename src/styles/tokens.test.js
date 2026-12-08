/**
 * Tokens only (CLAUDE.md directive 4): component CSS takes every colour from
 * src/styles/tokens.css, so both themes always work.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const cssFiles = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? cssFiles(p) : n.endsWith('.css') ? [p] : [];
  });

// Literal colours: hex, rgb()/hsl() with numbers, or named colours in a value.
const LITERAL = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(\s*\d|:\s*(?:black|white)\b/i;

describe('design tokens', () => {
  it('no literal colours outside tokens.css', () => {
    const offenders = cssFiles('src')
      .filter((p) => !p.endsWith('tokens.css'))
      .flatMap((p) =>
        readFileSync(p, 'utf8')
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .split('\n')
          .map((line, i) => [`${p}:${i + 1}`, line])
          .filter(([, line]) => LITERAL.test(line))
          .map(([where, line]) => `${where}  ${line.trim()}`)
      );
    expect(offenders).toEqual([]);
  });
});

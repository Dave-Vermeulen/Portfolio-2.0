/**
 * Guards the security headers in vercel.json against drift.
 * If you edit the inline theme script in index.html, update its sha256 in the
 * CSP (this test prints the expected value).
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const html = readFileSync('index.html', 'utf8');
const all = vercel.headers.find((h) => h.source === '/:path*').headers;
const header = (key) => all.find((h) => h.key === key)?.value;
const csp = header('Content-Security-Policy');
const directive = (name) =>
  csp
    .split(';')
    .map((d) => d.trim())
    .find((d) => d.startsWith(`${name} `)) ?? '';

const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
  .filter((m) => !m[1].includes('ld+json'))
  .map((m) => m[2]);

describe('security headers', () => {
  it('script-src has no unsafe-inline or unsafe-eval', () => {
    expect(directive('script-src')).not.toMatch(/unsafe-inline|unsafe-eval/);
  });

  it('every inline script in index.html is allowed by hash', () => {
    for (const body of inlineScripts) {
      const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
      expect(directive('script-src'), `add ${hash} to script-src`).toContain(hash);
    }
  });

  it('locks down framing, objects and base URI', () => {
    expect(directive('frame-ancestors')).toBe("frame-ancestors 'none'");
    expect(directive('object-src')).toBe("object-src 'none'");
    expect(directive('base-uri')).toBe("base-uri 'self'");
  });

  it('sends the hardening headers', () => {
    expect(header('X-Content-Type-Options')).toBe('nosniff');
    expect(header('X-Frame-Options')).toBe('DENY');
    expect(header('Cross-Origin-Opener-Policy')).toBe('same-origin');
    expect(header('Strict-Transport-Security')).toMatch(
      /max-age=\d{8,}; includeSubDomains; preload/
    );
    expect(header('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
  });
});

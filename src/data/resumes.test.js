/**
 * Resume PDFs are public downloads: their data must match the real files,
 * and they must never carry private details (referees' contacts) or banned
 * references. Text is read with `pdftotext` (poppler-utils; installed in CI).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CONTACT } from './contact.js';
import { RESUME_ROLES } from './resumeRoles.js';

const dir = 'src/Assets/resumes';
const pdfs = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.pdf')) : [];
const pageCount = (file) =>
  (readFileSync(file, 'latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
const hasPdftotext = (() => {
  try {
    execFileSync('pdftotext', ['-v'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
})();
const BANNED = /open mosque|open youth|hotdeskza|wynberg|acqui/i;

describe('resume data', () => {
  it.each(RESUME_ROLES)('$slug has its PDF, preview and correct page count', (role) => {
    expect(existsSync(`${dir}/${role.slug}.pdf`)).toBe(true);
    expect(existsSync(`${dir}/${role.slug}-p1.webp`)).toBe(true);
    expect(role.pages).toBe(pageCount(`${dir}/${role.slug}.pdf`));
  });

  it('every PDF in the folder has a role', () => {
    const slugs = RESUME_ROLES.map((r) => r.slug);
    for (const f of pdfs) expect(slugs).toContain(f.replace(/\.pdf$/, ''));
  });
});

describe.skipIf(!hasPdftotext && !process.env.CI)('resume privacy', () => {
  it.each(pdfs.length ? pdfs : ['(none)'])('%s has no private or banned content', (pdf) => {
    if (pdf === '(none)') return;
    const text = execFileSync('pdftotext', [`${dir}/${pdf}`, '-'], { encoding: 'utf8' });
    expect(text, 'no referee section: use "References available on request"').not.toMatch(
      /^\s*references\s*$(?![\s\S]*available on request)/im
    );
    const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
    expect(emails.filter((e) => e.toLowerCase() !== CONTACT.email)).toEqual([]);
    expect(text).not.toMatch(BANNED);
  });
});

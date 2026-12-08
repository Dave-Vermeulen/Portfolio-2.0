/** Resume data must match the real files, or the reserved page boxes shift. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RESUME_ROLES } from './resumeRoles.js';

const dir = 'src/Assets/resumes';
/** Count /Type /Page objects (not /Pages) without a PDF parser. */
const pageCount = (file) =>
  (readFileSync(file, 'latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

describe('resume data', () => {
  it.each(RESUME_ROLES)('$slug has its PDF, preview and correct page count', (role) => {
    expect(existsSync(`${dir}/${role.slug}.pdf`)).toBe(true);
    expect(existsSync(`${dir}/${role.slug}-p1.webp`)).toBe(true);
    expect(role.pages).toBe(pageCount(`${dir}/${role.slug}.pdf`));
  });

  it('every PDF in the folder has a role', () => {
    const slugs = RESUME_ROLES.map((r) => r.slug);
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.pdf'))) {
      expect(slugs).toContain(f.replace(/\.pdf$/, ''));
    }
  });
});

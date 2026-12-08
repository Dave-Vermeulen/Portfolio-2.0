/** Resume data must match the real PDFs, or the reserved page boxes shift. */
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const dir = 'src/Assets/resumes';
const src = readFileSync('src/data/resumes.js', 'utf8');
/** Count /Type /Page objects (not /Pages) in a PDF without a parser. */
const pageCount = (file) =>
  (readFileSync(`${dir}/${file}`, 'latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

describe('resume data', () => {
  const pdfs = readdirSync(dir).filter((f) => f.endsWith('.pdf'));

  it.each(pdfs)('%s has a preview webp and a matching page count', (pdf) => {
    const slug = pdf.replace(/\.pdf$/, '');
    expect(readdirSync(dir)).toContain(`${slug}-p1.webp`);
    const block = src.slice(src.indexOf(`slug: '${slug}'`)).split('},')[0];
    expect(Number(block.match(/pages: (\d+)/)?.[1]), slug).toBe(pageCount(pdf));
  });
});

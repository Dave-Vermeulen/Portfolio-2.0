/**
 * Generates a page-1 preview (webp) for every resume PDF, used as the
 * instant-paint placeholder on /resume while pdf.js loads.
 * Needs `pdftoppm` (poppler-utils) on PATH. Re-run whenever a PDF changes:
 *   npm run generate:resume-previews
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = 'src/Assets/resumes';
for (const pdf of readdirSync(dir).filter((f) => f.endsWith('.pdf'))) {
  const base = join(dir, pdf.replace(/\.pdf$/, ''));
  execFileSync('pdftoppm', [
    '-f',
    '1',
    '-l',
    '1',
    '-r',
    '150',
    '-png',
    '-singlefile',
    `${base}.pdf`,
    `${base}-p1`,
  ]);
  await sharp(`${base}-p1.png`)
    .resize({ width: 640 })
    .webp({ quality: 50, effort: 6 })
    .toFile(`${base}-p1.webp`);
  rmSync(`${base}-p1.png`);
  console.log(`✓ ${base}-p1.webp`);
}

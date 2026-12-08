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
// The PDFs are public downloads: refuse anything with other people's emails.
const OWN_EMAIL = 'vermeulend002@gmail.com';
for (const pdf of readdirSync(dir).filter((f) => f.endsWith('.pdf'))) {
  const base = join(dir, pdf.replace(/\.pdf$/, ''));
  const text = execFileSync('pdftotext', [`${base}.pdf`, '-'], { encoding: 'utf8' });
  const others = (text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []).filter(
    (e) => e.toLowerCase() !== OWN_EMAIL
  );
  if (others.length) {
    console.error(
      `✗ ${pdf}: contains other people's emails (${others.length}). Remove references first.`
    );
    process.exit(1);
  }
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

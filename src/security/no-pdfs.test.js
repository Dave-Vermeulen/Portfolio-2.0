/**
 * CVs are emailed personally, never published (2026-12-08: published PDFs
 * leaked referees' contact details). No PDF may ship with the site.
 */
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const findPdfs = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return findPdfs(path);
    return name.toLowerCase().endsWith('.pdf') ? [path] : [];
  });

describe('published files', () => {
  it('contain no PDFs in src/ or public/', () => {
    expect([...findPdfs('src'), ...findPdfs('public')]).toEqual([]);
  });
});

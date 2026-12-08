#!/usr/bin/env node
/**
 * Generate the star positions in `src/components/Stars.module.css`.
 *
 * Stars are box-shadows on 1–3px elements (no canvas, no JS at runtime).
 * Drift layers get every star twice — at y and y+100vh — so the
 * translateY(-100vh) loop is seamless. Seeded, so output is stable.
 *
 * Usage:  npm run generate:stars   (rewrites the block between the markers)
 */
import { readFile, writeFile } from 'node:fs/promises';

const FILE = 'src/components/Stars.module.css';
const START = '/* @generated stars:start */';
const END = '/* @generated stars:end */';

let seed = 20261208;
const rand = () => {
  // mulberry32
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const r1 = (n) => Math.round(n * 10) / 10;

/** @param {number} count @param {string[]} colors @param {{ loop?: boolean, blur?: number }} o */
function shadows(count, colors, { loop = false, blur = 0 } = {}) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    const x = r1(rand() * 100);
    const y = r1(rand() * 100);
    const c = colors[Math.floor(rand() * colors.length)];
    const b = blur ? ` ${blur}px` : '';
    out.push(`${x}vw ${y}vh${b} ${c}`);
    if (loop) out.push(`${x}vw ${r1(y + 100)}vh${b} ${c}`);
  }
  return out.join(',\n    ');
}

const STAR = 'var(--sky-star)';
const TINT = 'var(--sky-star-tint)';
const ACCENT = 'var(--color-secondary)';

const css = `${START}
.layer1 {
  box-shadow:
    ${shadows(140, [STAR, STAR, STAR, TINT], { loop: true })};
}

.layer2 {
  box-shadow:
    ${shadows(60, [STAR, TINT, TINT], { loop: true })};
}

.layer3 {
  box-shadow:
    ${shadows(22, [STAR, ACCENT], { loop: true, blur: 1 })};
}

.tw1 {
  box-shadow:
    ${shadows(14, [STAR, TINT], { blur: 3 })};
}

.tw2 {
  box-shadow:
    ${shadows(12, [STAR, ACCENT], { blur: 4 })};
}

.tw3 {
  box-shadow:
    ${shadows(10, [TINT, STAR], { blur: 5 })};
}
${END}`;

const src = await readFile(FILE, 'utf8');
const a = src.indexOf(START);
const b = src.indexOf(END);
if (a === -1 || b === -1) throw new Error(`Markers not found in ${FILE}`);
await writeFile(FILE, src.slice(0, a) + css + src.slice(b + END.length));
console.log(`✓ Wrote stars into ${FILE}`);

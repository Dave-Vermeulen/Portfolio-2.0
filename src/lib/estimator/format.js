/**
 * ZAR formatting, ported from go2tech-website `src/lib/format-zar.ts`.
 * Deterministic on purpose (no toLocaleString), so server and client render
 * identical strings once this moves to the v4 SSG stack.
 */

// No-break space: SA convention groups thousands with a space, and a no-break
// one keeps "R18 000" from wrapping mid-amount on narrow cards.
const GROUP_SEPARATOR = '\u00a0';
// Negatives take a true minus sign (U+2212) ahead of the currency, never "R-4 500".
const MINUS = '\u2212';

/** 5000 → "5 000" (rounded, no-break space). @param {number} n */
export function groupThousands(n) {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, GROUP_SEPARATOR);
}

/** 18000 → "R18 000"; -4500 → "−R4 500". @param {number} amount */
export function formatZar(amount) {
  const rounded = Math.round(amount);
  return rounded < 0 ? `${MINUS}R${groupThousands(-rounded)}` : `R${groupThousands(rounded)}`;
}

/**
 * "From R18 000 setup + R2 100/mo"; zero parts are omitted, null if both are zero.
 * @param {{ setupZar: number, monthlyZar: number }} totals
 */
export function formatStartingPrice({ setupZar, monthlyZar }) {
  const parts = [
    setupZar > 0 ? `${formatZar(setupZar)} setup` : null,
    monthlyZar > 0 ? `${formatZar(monthlyZar)}/mo` : null,
  ].filter(Boolean);
  return parts.length > 0 ? `From ${parts.join(' + ')}` : null;
}

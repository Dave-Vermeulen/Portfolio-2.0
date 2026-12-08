/**
 * Quote reference, dates and the plain-text summary sent with a lead.
 * Kept out of the engine so the engine stays pure (no Date, no randomness).
 */
import { getItem } from '../../data/catalog.js';
import { PRICING_STATUS, QUOTE_VALID_DAYS } from '../../data/pricing.js';
import { formatZar } from './format.js';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I

/**
 * "DV-20261208-7KQ4". Not secret, just a label to quote back on a call.
 * @param {Date} date
 * @param {() => number} [random]
 */
export function makeQuoteRef(date, random = Math.random) {
  const ymd = date.toISOString().slice(0, 10).replaceAll('-', '');
  let tail = '';
  for (let i = 0; i < 4; i += 1) tail += ALPHABET[Math.floor(random() * ALPHABET.length)];
  return `DV-${ymd}-${tail}`;
}

/** @param {Date} date */
export function validUntil(date) {
  const d = new Date(date);
  d.setDate(d.getDate() + QUOTE_VALID_DAYS);
  return d;
}

/** "8 Dec 2026" @param {Date} date */
export const formatDate = (date) =>
  date.toLocaleDateString('en-ZA', { year: 'numeric', month: 'short', day: 'numeric' });

/**
 * Plain-text quote for the lead email (Formspree) and the Cal.com notes.
 * @param {{ ref: string, scope: import('./scope.js').Scope, estimate: import('./engine.js').Estimate }} q
 */
export function quoteText({ ref, scope, estimate }) {
  const { totals, vat } = estimate;
  const lines = [
    `Quote ${ref}${PRICING_STATUS === 'placeholder' ? ' (indicative)' : ''}`,
    `Items: ${scope.selected.map((s) => getItem(s)?.name ?? s).join(', ')}`,
    '',
    ...estimate.lineItems.map(
      (l) => `- ${l.label}: ${formatZar(l.totalZar)}${l.kind === 'monthly' ? '/mo' : ''}`
    ),
    '',
    `Setup: ${formatZar(totals.setupZar)}`,
    `Monthly: ${formatZar(totals.monthlyZar)}/mo`,
    vat.registered ? `VAT (${vat.rate * 100}%) added on top.` : 'VAT not charged.',
  ];
  if (estimate.needsCall) {
    lines.push('', 'Needs a call:', ...estimate.escalationReasons.map((r) => `- ${r.message}`));
  }
  return lines.join('\n');
}

/** Short one-liner for the Cal.com `notes` field. */
export const calNotes = (ref, totals) =>
  `Quote ${ref} | Setup ${formatZar(totals.setupZar)} | Monthly ${formatZar(totals.monthlyZar)}/mo`.replace(
    /\u00a0/g,
    ' '
  );

/** Keep prefilled message bodies under common mailto/URL length limits. */
const MAX_BODY = 1500;

/**
 * Links that let a visitor send their quote themselves when the automatic
 * send failed, so the lead is never lost.
 * @param {{ ref: string, text: string, name: string, email: string, whatsapp: string }} p
 * @returns {{ mailto: string, whatsapp: string }}
 */
export function fallbackLinks({ ref, text, name, email, whatsapp }) {
  const body = `Hi Dawūd, here is my estimate from your site.\n\n${text}`;
  const clipped = body.length > MAX_BODY ? `${body.slice(0, MAX_BODY - 1)}…` : body;
  const subject = `Portfolio quote ${ref}${name ? ` — ${name}` : ''}`;
  return {
    mailto: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(clipped)}`,
    whatsapp: `https://wa.me/${whatsapp}?text=${encodeURIComponent(clipped)}`,
  };
}

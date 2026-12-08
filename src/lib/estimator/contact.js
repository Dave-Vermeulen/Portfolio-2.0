/**
 * Contact-details rules for the estimator, ported from go2tech-website
 * `src/lib/quote-submission-schema.ts` (`contactDetailsSchema`) without Zod.
 */
import { isPossiblePhoneNumber } from 'react-phone-number-input';

/**
 * The name is echoed back in emails, so it may not carry a URL, an address or
 * a domain (`label.tld`), while initials like "J. R." still pass.
 */
export const LINK_LIKE = /:\/\/|www\.|@|[\p{L}\p{N}-]+\.\p{L}{2,}/iu;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const BUDGET_MAX = 100_000_000;

/**
 * @typedef {{
 *   name: string, email: string, phone: string, company: string,
 *   budget: string, consent: boolean, website: string,
 * }} ContactDraft
 */

/** @type {ContactDraft} */
export const EMPTY_CONTACT = {
  name: '',
  email: '',
  phone: '',
  company: '',
  budget: '',
  consent: false,
  website: '', // honeypot
};

/** "50 000" → 50000; "" → undefined; anything else → NaN. @param {string} val */
export function parseBudget(val) {
  const stripped = String(val ?? '').replace(/[\s\u00a0]/g, '');
  if (stripped === '') return undefined;
  return /^\d+$/.test(stripped) ? Number(stripped) : Number.NaN;
}

/**
 * Field errors in DOM order (the first key is focused on submit).
 * @param {ContactDraft} v
 * @returns {Partial<Record<keyof ContactDraft, string>>}
 */
export function validateContact(v) {
  const errors = {};
  const name = v.name.trim();
  if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (name.length > 120) errors.name = 'Name is too long.';
  else if (LINK_LIKE.test(name)) errors.name = 'Please enter your name only.';

  const email = v.email.trim();
  if (!email) errors.email = 'Email is required.';
  else if (email.length > 254 || !EMAIL_RE.test(email))
    errors.email = 'Enter a valid email address.';

  if (v.phone && !isPossiblePhoneNumber(v.phone))
    errors.phone = 'Enter a valid phone number, or leave it empty.';

  if (v.company.trim().length > 160) errors.company = 'Company name is too long.';

  const budget = parseBudget(v.budget);
  if (budget !== undefined && (!Number.isInteger(budget) || budget < 0 || budget > BUDGET_MAX))
    errors.budget = 'Enter a whole rand amount.';

  if (v.consent !== true) errors.consent = 'Please consent so I can prepare your quote.';
  return errors;
}

/** True when the hidden honeypot was filled (a bot). @param {ContactDraft} v */
export const isBot = (v) => v.website.trim() !== '';

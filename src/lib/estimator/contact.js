/**
 * Contact-details rules for the estimator, ported from go2tech-website
 * `src/lib/quote-submission-schema.ts` (`contactDetailsSchema`) without Zod.
 */
import { isPossiblePhoneNumber } from 'react-phone-number-input';
import { COMPANY_MAX, compact, emailError, nameError, tooLong } from '../validation.js';

export { isBot } from '../validation.js';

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
  const budget = parseBudget(v.budget);
  return compact({
    name: nameError(v.name),
    email: emailError(v.email),
    phone:
      v.phone && !isPossiblePhoneNumber(v.phone)
        ? 'Enter a valid phone number, or leave it empty.'
        : undefined,
    company: tooLong(v.company, COMPANY_MAX, 'Company name is too long.'),
    budget:
      budget !== undefined && (!Number.isInteger(budget) || budget < 0 || budget > BUDGET_MAX)
        ? 'Enter a whole rand amount.'
        : undefined,
    consent: v.consent === true ? undefined : 'Please consent so I can prepare your quote.',
  });
}

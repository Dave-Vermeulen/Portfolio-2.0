/**
 * Shared input rules for every form (booking, quote, CV request). Each form
 * composes these; no form defines its own email or name checks.
 */

/**
 * Names are echoed back in emails, so they may not carry a URL, an address
 * or a domain (`label.tld`), while initials like "J. R." still pass.
 */
export const LINK_LIKE = /:\/\/|www\.|@|[\p{L}\p{N}-]+\.\p{L}{2,}/iu;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const NAME_MAX = 120;
export const EMAIL_MAX = 254;
export const COMPANY_MAX = 160;
export const MESSAGE_MAX = 1000;

/** @param {string} value @param {string} [label] @returns {string | undefined} */
export function nameError(value, label = 'Name') {
  const v = value.trim();
  if (!v) return `Please enter your ${label.toLowerCase()}.`;
  if (v.length < 2) return `${label} must be at least 2 characters.`;
  if (v.length > NAME_MAX) return `${label} is too long.`;
  if (LINK_LIKE.test(v)) return 'Please enter your name only.';
  return undefined;
}

/** @param {string} value @returns {string | undefined} */
export function emailError(value) {
  const v = value.trim();
  if (!v) return 'Email is required.';
  if (v.length > EMAIL_MAX || !EMAIL_RE.test(v)) return 'Enter a valid email address.';
  return undefined;
}

/** @param {string} value @param {number} max @param {string} message */
export const tooLong = (value, max, message) => (value.trim().length > max ? message : undefined);

/** Drops undefined entries, keeping key order (= DOM order for focus). */
export const compact = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, v]) => v !== undefined));

/** True when a hidden honeypot field was filled (a bot). @param {{ website: string }} v */
export const isBot = (v) => v.website.trim() !== '';

/**
 * CV request form logic (pure, unit-tested). The request goes to Dawūd via
 * Formspree; he replies personally with the PDF that fits the visitor's
 * intent (spec: docs/superpowers/specs/2026-12-08-resume-page-design.md).
 */
import { CV_REQUEST_INTENTS } from '../data/resume.js';
import { EMAIL_RE, LINK_LIKE } from './estimator/contact.js';

export const MESSAGE_MAX = 1000;

/** @typedef {{ name: string, email: string, company: string, intent: string, message: string, consent: boolean, website: string }} CvRequestDraft */

/** @type {CvRequestDraft} */
export const EMPTY_CV_REQUEST = {
  name: '',
  email: '',
  company: '',
  intent: '',
  message: '',
  consent: false,
  website: '', // honeypot
};

/**
 * Field errors in DOM order (the first key is focused on submit).
 * @param {CvRequestDraft} v
 */
export function validateCvRequest(v) {
  const errors = {};
  const name = v.name.trim();
  if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (name.length > 120) errors.name = 'Name is too long.';
  else if (LINK_LIKE.test(name)) errors.name = 'Please enter your name only.';

  const email = v.email.trim();
  if (!email) errors.email = 'Email is required.';
  else if (email.length > 254 || !EMAIL_RE.test(email))
    errors.email = 'Enter a valid email address.';

  if (v.company.trim().length > 160) errors.company = 'Company name is too long.';
  if (!CV_REQUEST_INTENTS.includes(v.intent))
    errors.intent = 'Please choose what you’re hiring for.';
  if (v.message.trim().length > MESSAGE_MAX)
    errors.message = `Please keep this under ${MESSAGE_MAX} characters.`;
  if (v.consent !== true) errors.consent = 'Please consent so I can email you my CV.';
  return errors;
}

/** True when the hidden honeypot was filled (a bot). @param {CvRequestDraft} v */
export const isBot = (v) => v.website.trim() !== '';

/**
 * Formspree payload. `_subject` lets Dawūd triage requests at a glance.
 * @param {CvRequestDraft} v
 * @param {string} lensLabel the resume view the visitor was reading
 */
export function cvRequestPayload(v, lensLabel) {
  const name = v.name.trim();
  return {
    _subject: `CV request (${v.intent}) — ${name}`,
    source: 'cv-request',
    name,
    email: v.email.trim(),
    company: v.company.trim(),
    intent: v.intent,
    viewing: lensLabel,
    message: v.message.trim(),
    consent: 'popia-v1',
    _gotcha: '',
  };
}

/**
 * Prefilled email for when sending fails, so the request is never lost.
 * @param {CvRequestDraft} v @param {string} to
 */
export function cvRequestMailto(v, to) {
  const subject = `CV request (${v.intent || 'general'}) — ${v.name.trim()}`;
  const body = [
    `Hi Dawūd, please send me your CV.`,
    '',
    `Hiring for: ${v.intent || '-'}`,
    v.company.trim() ? `Company: ${v.company.trim()}` : null,
    v.message.trim() ? `\n${v.message.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

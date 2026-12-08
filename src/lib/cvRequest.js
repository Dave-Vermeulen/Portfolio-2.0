/**
 * CV request form logic (pure, unit-tested). The request goes to Dawūd via
 * Formspree; he replies personally with the PDF that fits the visitor's
 * intent (spec: docs/superpowers/specs/2026-12-08-resume-page-design.md).
 */
import { CV_REQUEST_INTENTS } from '../data/resume.js';
import { directLinks } from './directLinks.js';
import { COMPANY_MAX, MESSAGE_MAX, compact, emailError, nameError, tooLong } from './validation.js';

export { MESSAGE_MAX, isBot } from './validation.js';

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
  return compact({
    name: nameError(v.name),
    email: emailError(v.email),
    company: tooLong(v.company, COMPANY_MAX, 'Company name is too long.'),
    intent: CV_REQUEST_INTENTS.includes(v.intent)
      ? undefined
      : 'Please choose what you’re hiring for.',
    message: tooLong(v.message, MESSAGE_MAX, `Please keep this under ${MESSAGE_MAX} characters.`),
    consent: v.consent === true ? undefined : 'Please consent so I can email you my CV.',
  });
}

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
  };
}

/**
 * Prefilled email/WhatsApp for when sending fails, so the request is never lost.
 * @param {CvRequestDraft} v
 */
export function cvRequestLinks(v) {
  const body = [
    'Hi Dawūd, please send me your CV.',
    '',
    `Hiring for: ${v.intent || '-'}`,
    v.company.trim() ? `Company: ${v.company.trim()}` : null,
    v.message.trim() ? `\n${v.message.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n');
  return directLinks({
    subject: `CV request (${v.intent || 'general'}) — ${v.name.trim()}`,
    body,
  });
}

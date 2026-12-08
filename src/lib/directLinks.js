import { mailtoLink, whatsappLink } from '../data/identity.js';

/** Keep prefilled message bodies under common mailto/URL length limits. */
export const MAX_BODY = 1500;

const clip = (s) => (s.length > MAX_BODY ? `${s.slice(0, MAX_BODY - 1)}…` : s);

/**
 * Prefilled "send it yourself" links (email + WhatsApp to Dawūd), used
 * whenever a form fails to send so a lead is never lost.
 * @param {{ subject: string, body: string }} m
 * @returns {{ mailto: string, whatsapp: string }}
 */
export function directLinks({ subject, body }) {
  const text = clip(body);
  return { mailto: mailtoLink({ subject, body: text }), whatsapp: whatsappLink(text) };
}

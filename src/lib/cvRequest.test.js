import { describe, expect, it } from 'vitest';
import { CV_REQUEST_INTENTS } from '../data/resume.js';
import {
  EMPTY_CV_REQUEST,
  cvRequestLinks,
  cvRequestPayload,
  isBot,
  validateCvRequest,
} from './cvRequest.js';

const valid = {
  ...EMPTY_CV_REQUEST,
  name: 'Thandi Mokoena',
  email: 'thandi@example.co.za',
  intent: CV_REQUEST_INTENTS[0],
  consent: true,
};

describe('validateCvRequest', () => {
  it('accepts a complete request', () => {
    expect(validateCvRequest(valid)).toEqual({});
  });

  it('reports errors in field order for an empty form', () => {
    expect(Object.keys(validateCvRequest(EMPTY_CV_REQUEST))).toEqual([
      'name',
      'email',
      'intent',
      'consent',
    ]);
  });

  it('rejects links in the name, bad emails, unknown intents and long messages', () => {
    const e = validateCvRequest({
      ...valid,
      name: 'see www.spam.com',
      email: 'nope',
      intent: 'hack',
      message: 'x'.repeat(1001),
    });
    expect(Object.keys(e)).toEqual(['name', 'email', 'intent', 'message']);
  });
});

describe('payload, bot check and fallback', () => {
  it('builds a triage-friendly Formspree payload', () => {
    const p = cvRequestPayload({ ...valid, company: ' Acme ' }, 'QA & Test Automation');
    expect(p._subject).toBe(`CV request (${CV_REQUEST_INTENTS[0]}) — Thandi Mokoena`);
    expect(p).toMatchObject({
      company: 'Acme',
      viewing: 'QA & Test Automation',
      consent: 'popia-v1',
    });
  });

  it('flags a filled honeypot', () => {
    expect(isBot({ ...valid, website: 'x' })).toBe(true);
    expect(isBot(valid)).toBe(false);
  });

  it('builds prefilled email and WhatsApp fallbacks', () => {
    const { mailto, whatsapp } = cvRequestLinks({ ...valid, message: 'Senior role' });
    expect(decodeURIComponent(mailto)).toMatch(/^mailto:[^?]+\?subject=CV request \(/);
    expect(decodeURIComponent(mailto)).toContain('Senior role');
    expect(whatsapp).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
  });
});

import { describe, expect, it } from 'vitest';
import { CATALOG, PRODUCTS, SERVICES } from '../../data/catalog.js';
import { calculateEstimate } from './engine.js';
import { EMPTY_CONTACT, isBot, parseBudget, validateContact } from './contact.js';
import { formatStartingPrice, formatZar, groupThousands } from './format.js';
import { CONTACT } from '../../data/identity.js';
import { calNotes, fallbackLinks, makeQuoteRef, quoteText, validUntil } from './quote.js';
import { normalizeScope } from './scope.js';

describe('format (ported from go2tech format-zar)', () => {
  it('groups thousands with a no-break space', () => {
    expect(groupThousands(5000)).toBe('5\u00a0000');
    expect(groupThousands(1234567.6)).toBe('1\u00a0234\u00a0568');
  });
  it('formats rands, negatives with a true minus', () => {
    expect(formatZar(18000)).toBe('R18\u00a0000');
    expect(formatZar(-4500)).toBe('−R4\u00a0500');
    expect(formatZar(0)).toBe('R0');
  });
  it('builds "From" labels, omitting zero parts', () => {
    expect(formatStartingPrice({ setupZar: 18000, monthlyZar: 2100 })).toBe(
      'From R18\u00a0000 setup + R2\u00a0100/mo'
    );
    expect(formatStartingPrice({ setupZar: 0, monthlyZar: 900 })).toBe('From R900/mo');
    expect(formatStartingPrice({ setupZar: 0, monthlyZar: 0 })).toBeNull();
  });
});

describe('normalizeScope', () => {
  it('drops unknown and duplicate slugs, keeps catalog order', () => {
    const s = normalizeScope({ selected: ['qa-audit', 'nope', 'whatsapp-nlp', 'qa-audit'] });
    expect(s.selected).toEqual(['whatsapp-nlp', 'qa-audit']);
  });
  it('clamps counts and defaults unknown ids', () => {
    const s = normalizeScope({
      selected: ['dispensary-os', 'commerce-dash', 'whatsapp-nlp'],
      options: {
        'dispensary-os': { branchCount: 9999 },
        'commerce-dash': { marketplaceCount: -2, skuBandId: 'huge' },
        'whatsapp-nlp': { tierId: 'free' },
      },
    });
    expect(s.options['dispensary-os'].branchCount).toBe(500);
    expect(s.options['commerce-dash']).toEqual({ marketplaceCount: 1, skuBandId: 'sku-500' });
    expect(s.options['whatsapp-nlp'].tierId).toBe('starter');
  });
  it('trims and caps the problem text; survives junk input', () => {
    expect(normalizeScope({ problem: `  ${'x'.repeat(2000)}  ` }).problem).toHaveLength(1000);
    expect(normalizeScope(null)).toEqual({
      selected: [],
      problem: '',
      businessType: '',
      newClient: false,
      options: {},
    });
    expect(normalizeScope({ selected: 'whatsapp-nlp' }).selected).toEqual([]);
  });
});

describe('contact rules (ported from go2tech contactDetailsSchema)', () => {
  const ok = { ...EMPTY_CONTACT, name: 'Thandi M', email: 'thandi@example.co.za', consent: true };
  it('accepts a minimal valid contact', () => {
    expect(validateContact(ok)).toEqual({});
  });
  it('rejects link-like names but keeps initials', () => {
    expect(validateContact({ ...ok, name: 'visit spam.com' }).name).toBeDefined();
    expect(validateContact({ ...ok, name: 'a@b' }).name).toBeDefined();
    expect(validateContact({ ...ok, name: 'J. R. Smith' }).name).toBeUndefined();
  });
  it('requires a valid email and consent', () => {
    const e = validateContact({ ...EMPTY_CONTACT, name: 'Al', email: 'nope' });
    expect(Object.keys(e)).toEqual(['email', 'consent']);
  });
  it('phone is optional but must be possible when given', () => {
    expect(validateContact({ ...ok, phone: '+27821234567' }).phone).toBeUndefined();
    expect(validateContact({ ...ok, phone: '+2712' }).phone).toBeDefined();
  });
  it('parses budgets', () => {
    expect(parseBudget('')).toBeUndefined();
    expect(parseBudget('50\u00a0000')).toBe(50000);
    expect(parseBudget('R5k')).toBeNaN();
    expect(validateContact({ ...ok, budget: '12.5' }).budget).toBeDefined();
  });
  it('detects the honeypot', () => {
    expect(isBot({ ...ok, website: 'http://x' })).toBe(true);
    expect(isBot(ok)).toBe(false);
  });
});

describe('quote helpers', () => {
  it('makes a readable reference', () => {
    const ref = makeQuoteRef(new Date('2026-12-08T10:00:00Z'), () => 0);
    expect(ref).toBe('DV-20261208-AAAA');
    expect(makeQuoteRef(new Date())).toMatch(/^DV-\d{8}-[A-Z2-9]{4}$/);
  });
  it('quotes are valid for 14 days', () => {
    expect(validUntil(new Date('2026-12-08')).toISOString().slice(0, 10)).toBe('2026-12-22');
  });
  it('builds a plain-text summary and Cal.com notes', () => {
    const scope = normalizeScope({ selected: ['whatsapp-nlp'] });
    const estimate = calculateEstimate(scope);
    const text = quoteText({ ref: 'DV-1', scope, estimate });
    expect(text).toContain('Quote DV-1');
    expect(text).toContain('WhatsApp NLP Engine');
    expect(text).toContain('VAT not charged.');
    expect(calNotes('DV-1', estimate.totals)).toBe(
      'Quote DV-1 | Setup R18 000 | Monthly R1 500/mo'
    );
  });
});

describe('catalog integrity', () => {
  it('has unique slugs and both categories', () => {
    const slugs = CATALOG.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(3);
    expect(SERVICES.length).toBe(4);
  });
  it('every item has copy and prices that produce line items', () => {
    for (const item of CATALOG) {
      expect(item.name && item.tagline && item.summary, item.slug).toBeTruthy();
      expect(item.highlights.length, item.slug).toBeGreaterThan(0);
      expect(
        calculateEstimate({ selected: [item.slug] }).lineItems.length,
        item.slug
      ).toBeGreaterThan(0);
    }
  });
});

describe('fallbackLinks', () => {
  const base = { ref: 'DV-1', name: 'Thandi' };

  it('builds a prefilled mailto and wa.me link', () => {
    const { mailto, whatsapp } = fallbackLinks({ ...base, text: 'Setup: R1 000' });
    expect(mailto.startsWith(`mailto:${CONTACT.email}?subject=`)).toBe(true);
    expect(decodeURIComponent(mailto)).toContain('Portfolio quote DV-1 — Thandi');
    expect(decodeURIComponent(mailto)).toContain('Setup: R1 000');
    expect(whatsapp.startsWith(`https://wa.me/${CONTACT.whatsapp}?text=`)).toBe(true);
    expect(decodeURIComponent(whatsapp)).toContain('Setup: R1 000');
  });

  it('clips very long quotes so the links stay usable', () => {
    const { whatsapp } = fallbackLinks({ ...base, text: 'x'.repeat(5000) });
    const text = decodeURIComponent(whatsapp.split('?text=')[1]);
    expect(text.length).toBeLessThanOrEqual(1500);
    expect(text.endsWith('…')).toBe(true);
  });
});

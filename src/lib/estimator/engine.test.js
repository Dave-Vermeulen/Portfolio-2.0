import { describe, expect, it } from 'vitest';
import { CATALOG, getItem } from '../../data/catalog.js';
import { ESCALATION, RATES } from '../../data/pricing.js';
import { calculateEstimate, startingPrice, sumTotals } from './engine.js';

const L = RATES.launch.hourlyZar; // 299
const S = RATES.standard.hourlyZar; // 450
const est = (scope) => calculateEstimate(scope);
const codes = (scope) => est(scope).escalationReasons.map((r) => r.code);

describe('calculateEstimate — products (ported from go2tech)', () => {
  it('whatsapp defaults to the first tier; setup is hours × standard rate', () => {
    const q = est({ selected: ['whatsapp-nlp'] });
    expect(q.totals).toEqual({ setupZar: 40 * S, monthlyZar: 1500 });
    expect(q.lineItems.map((l) => l.id)).toEqual(['whatsapp-nlp:setup', 'whatsapp-nlp:monthly']);
    expect(q.lineItems[0]).toMatchObject({ unit: 'hour', quantity: 40, unitZar: S });
    expect(q.lineItems[1].label).toBe(
      'WhatsApp NLP Engine — Starter tier (up to 1\u00a0000 conversations/month)'
    );
  });

  it('commerce dash with 2 marketplaces and sku-5k', () => {
    const q = est({
      selected: ['commerce-dash'],
      options: { 'commerce-dash': { marketplaceCount: 2, skuBandId: 'sku-5k' } },
    });
    expect(q.totals).toEqual({ setupZar: 60 * S, monthlyZar: 2 * 1200 + 2400 });
    expect(q.lineItems.find((l) => l.id === 'commerce-dash:marketplaces')).toMatchObject({
      quantity: 2,
      unitZar: 1200,
      totalZar: 2400,
    });
  });

  it('dispensary scales by branch and pluralises labels', () => {
    const q = est({
      selected: ['dispensary-os'],
      options: { 'dispensary-os': { branchCount: 3 } },
    });
    expect(q.totals).toEqual({ setupZar: 96 * S, monthlyZar: 5400 });
    expect(q.lineItems[1].label).toBe('Trichome Dispensary OS subscription × 3 branches');
    const one = est({ selected: ['dispensary-os'] });
    expect(one.lineItems[1].label).toBe('Trichome Dispensary OS subscription × 1 branch');
  });

  it('medtech uses organisation scale', () => {
    const q = est({
      selected: ['medtech-dash'],
      options: { 'medtech-dash': { scale: 'clinic_group' } },
    });
    expect(q.totals).toEqual({ setupZar: 150 * S, monthlyZar: 7500 });
  });

  it('hosting charges per app at the chosen tier', () => {
    const q = est({
      selected: ['managed-hosting'],
      options: { 'managed-hosting': { tierId: 'medium', appCount: 2 } },
    });
    expect(q.totals).toEqual({ setupZar: 40 * S, monthlyZar: 3600 });
  });
});

describe('calculateEstimate — hourly services', () => {
  it('every service is priced at the standard rate', () => {
    expect(
      est({ selected: ['qa-audit'], options: { 'qa-audit': { sizeId: 'medium' } } }).totals
    ).toEqual({
      setupZar: 48 * S,
      monthlyZar: 0,
    });
    expect(est({ selected: ['mvp-build'] }).totals.setupZar).toBe(80 * S);
  });

  it('a rate sent from the client is ignored (no self-selected discount)', () => {
    const q = est({ selected: ['mvp-build'], options: { 'mvp-build': { rate: 'launch' } } });
    expect(q.totals.setupZar).toBe(80 * S);
  });

  it('retainer bills monthly', () => {
    const q = est({ selected: ['product-ops-support'] });
    expect(q.totals).toEqual({ setupZar: 0, monthlyZar: 8 * S });
    expect(q.lineItems[0].label).toContain('per month');
  });
});

describe('new-client launch rate', () => {
  it('adds one visible discount line over all setup hours', () => {
    const q = est({ selected: ['whatsapp-nlp', 'mvp-build'], newClient: true });
    const d = q.lineItems.at(-1);
    expect(d).toMatchObject({
      id: 'discount:new-client',
      slug: null,
      kind: 'setup',
      quantity: 40 + 80,
      unitZar: L - S,
    });
    expect(q.totals.setupZar).toBe(120 * L);
    expect(q.totals.monthlyZar).toBe(1500);
  });

  it('never discounts monthly retainer hours', () => {
    const q = est({ selected: ['product-ops-support'], newClient: true });
    expect(q.lineItems.some((l) => l.id === 'discount:new-client')).toBe(false);
    expect(q.totals.monthlyZar).toBe(8 * S);
  });

  it('only a strict true counts', () => {
    const q = est({ selected: ['launch-site'], newClient: 'yes' });
    expect(q.totals.setupZar).toBe(16 * S);
  });
});

describe('totals, VAT and combinations', () => {
  it('sums several items in catalog order', () => {
    const q = est({ selected: ['qa-audit', 'whatsapp-nlp'] });
    expect(q.lineItems[0].slug).toBe('whatsapp-nlp');
    expect(q.totals).toEqual(sumTotals(q.lineItems));
  });

  it('adds no VAT while not registered', () => {
    const q = est({ selected: ['whatsapp-nlp'] });
    expect(q.vat.registered).toBe(false);
    expect(q.totalsInclVat).toEqual(q.totals);
  });

  it('an empty scope is an empty estimate', () => {
    const q = est({});
    expect(q.lineItems).toEqual([]);
    expect(q.totals).toEqual({ setupZar: 0, monthlyZar: 0 });
    expect(q.needsCall).toBe(false);
  });
});

describe('escalation (go2tech rules, adapted)', () => {
  it('flags hospital scale', () => {
    expect(
      codes({
        selected: ['medtech-dash'],
        options: { 'medtech-dash': { scale: 'enterprise_hospital' } },
      })
    ).toContain('enterprise_hospital');
  });

  it('flags more branches than the limit', () => {
    const branchCount = ESCALATION.maxBranches + 1;
    expect(
      codes({ selected: ['dispensary-os'], options: { 'dispensary-os': { branchCount } } })
    ).toContain('multi_branch');
    expect(
      codes({ selected: ['dispensary-os'], options: { 'dispensary-os': { branchCount: 5 } } })
    ).not.toContain('multi_branch');
  });

  it('flags a platform-sized build and large totals', () => {
    const c = codes({
      selected: ['mvp-build'],
      options: { 'mvp-build': { sizeId: 'large', rate: 'standard' } },
    });
    expect(c).toEqual(expect.arrayContaining(['large_build', 'setup_threshold']));
  });

  it('a small job needs no call', () => {
    expect(est({ selected: ['launch-site'] }).needsCall).toBe(false);
  });
});

describe('startingPrice', () => {
  it('is the cheapest configuration of every item', () => {
    for (const item of CATALOG) {
      const p = startingPrice(item);
      expect(p.setupZar + p.monthlyZar, item.slug).toBeGreaterThan(0);
    }
    // "From" labels show the lowest price: the new-client rate.
    expect(startingPrice(getItem('whatsapp-nlp'))).toEqual({ setupZar: 40 * L, monthlyZar: 1500 });
  });
});

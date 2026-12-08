/**
 * Pricing engine, ported from go2tech-website `src/lib/pricing-engine.ts`.
 * Pure and deterministic: the same scope always gives the same estimate.
 *
 * Changes from go2tech: setup work is hours × rate (pricing.js), an `hourly`
 * model for Dawūd's services, and VAT totals.
 */
import { CATALOG, getItem } from '../../data/catalog.js';
import { BASE_RATE, ESCALATION, NEW_CLIENT_RATE, RATES, VAT } from '../../data/pricing.js';
import { ORGANIZATION_SCALE_LABELS } from './constants.js';
import { groupThousands } from './format.js';
import { normalizeOptions, normalizeScope } from './scope.js';

/**
 * @typedef {{
 *   id: string, slug: string | null, label: string, kind: 'setup' | 'monthly',
 *   quantity: number, unit: 'hour' | 'item', unitZar: number, totalZar: number,
 * }} LineItem
 * @typedef {{ setupZar: number, monthlyZar: number }} Totals
 * @typedef {'large_build' | 'enterprise_hospital' | 'multi_branch' | 'setup_threshold' | 'monthly_threshold'} EscalationCode
 * @typedef {{ code: EscalationCode, message: string }} EscalationReason
 * @typedef {{
 *   lineItems: LineItem[],
 *   totals: Totals,
 *   vat: { registered: boolean, rate: number, setupZar: number, monthlyZar: number },
 *   totalsInclVat: Totals,
 *   escalationReasons: EscalationReason[],
 *   needsCall: boolean,
 * }} Estimate
 */

const baseRate = () => RATES[BASE_RATE].hourlyZar;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/**
 * @param {import('../../data/catalog.js').CatalogItem} item
 * @param {string} part
 * @param {string} label
 * @param {LineItem['kind']} kind
 * @param {number} quantity
 * @param {number} unitZar
 * @param {LineItem['unit']} [unit]
 * @returns {LineItem}
 */
function line(item, part, label, kind, quantity, unitZar, unit = 'item') {
  return {
    id: `${item.slug}:${part}`,
    slug: item.slug,
    label,
    kind,
    quantity,
    unit,
    unitZar,
    totalZar: quantity * unitZar,
  };
}

/** Setup work priced as hours × the base (standard) rate. */
const setupHours = (item, label, hours) =>
  line(
    item,
    'setup',
    `${label} (${plural(hours, 'hour', 'hours')})`,
    'setup',
    hours,
    baseRate(),
    'hour'
  );

/**
 * @param {import('../../data/catalog.js').CatalogItem} item
 * @param {import('./scope.js').ItemOptions} opts already normalized
 * @returns {LineItem[]}
 */
export function itemLines(item, opts) {
  const p = item.pricing;
  switch (p.model) {
    case 'tiered': {
      const tier = p.tiers.find((t) => t.id === opts.tierId) ?? p.tiers[0];
      return [
        setupHours(item, `${item.name} setup`, p.setupHours),
        line(
          item,
          'monthly',
          `${item.name} — ${tier.label} tier (up to ${groupThousands(tier.upTo)} ${p.unitLabel})`,
          'monthly',
          1,
          tier.monthlyZar
        ),
      ];
    }
    case 'per_marketplace': {
      const count = opts.marketplaceCount ?? 1;
      const band = p.skuBands.find((b) => b.id === opts.skuBandId) ?? p.skuBands[0];
      return [
        setupHours(item, `${item.name} setup`, p.setupHours),
        line(
          item,
          'marketplaces',
          `Marketplace connectors × ${count}`,
          'monthly',
          count,
          p.perMarketplaceMonthlyZar
        ),
        line(item, 'skus', band.label, 'monthly', 1, band.monthlyZar),
      ];
    }
    case 'per_branch': {
      const n = opts.branchCount ?? 1;
      const hours = n * p.setupHoursPerBranch;
      return [
        setupHours(item, `${item.name} setup × ${plural(n, 'branch', 'branches')}`, hours),
        line(
          item,
          'monthly',
          `${item.name} subscription × ${plural(n, 'branch', 'branches')}`,
          'monthly',
          n,
          p.monthlyPerBranchZar
        ),
      ];
    }
    case 'org_scale': {
      const key = opts.scale ?? 'practice';
      const s = p.scales[key];
      const scaleLabel = ORGANIZATION_SCALE_LABELS[key] ?? key;
      return [
        setupHours(item, `${item.name} setup — ${scaleLabel}`, s.setupHours),
        line(
          item,
          'monthly',
          `${item.name} subscription — ${scaleLabel}`,
          'monthly',
          1,
          s.monthlyZar
        ),
      ];
    }
    case 'hosting_tier': {
      const tier = p.tiers.find((t) => t.id === opts.tierId) ?? p.tiers[0];
      const apps = opts.appCount ?? 1;
      const hours = apps * tier.setupHours;
      return [
        setupHours(item, `Hosting setup (${tier.label}) × ${plural(apps, 'app', 'apps')}`, hours),
        line(
          item,
          'monthly',
          `Managed hosting (${tier.label}) × ${plural(apps, 'app', 'apps')}`,
          'monthly',
          apps,
          tier.monthlyZar
        ),
      ];
    }
    case 'hourly': {
      const size = p.sizes.find((s) => s.id === opts.sizeId) ?? p.sizes[0];
      const per = p.billing === 'monthly' ? ' per month' : '';
      return [
        line(
          item,
          'hours',
          `${item.name} — ${size.label} (${plural(size.hours, 'hour', 'hours')}${per})`,
          p.billing,
          size.hours,
          baseRate(),
          'hour'
        ),
      ];
    }
    default: {
      return [];
    }
  }
}

/** Sums line totals by kind (go2tech `line-totals.ts`). @param {LineItem[]} lines @returns {Totals} */
export function sumTotals(lines) {
  const totals = { setupZar: 0, monthlyZar: 0 };
  for (const l of lines) {
    if (l.kind === 'setup') totals.setupZar += l.totalZar;
    else totals.monthlyZar += l.totalZar;
  }
  return totals;
}

/** @param {Totals} totals */
export function vatFor(totals) {
  const rate = VAT.registered ? VAT.rate : 0;
  return {
    registered: VAT.registered,
    rate: VAT.rate,
    setupZar: Math.round(totals.setupZar * rate),
    monthlyZar: Math.round(totals.monthlyZar * rate),
  };
}

/**
 * @param {import('./scope.js').Scope} scope normalized
 * @param {Totals} totals
 * @param {LineItem[]} lines
 * @returns {EscalationReason[]}
 */
export function evaluateEscalation(scope, totals, lines) {
  const reasons = [];
  const has = (slug) => scope.selected.includes(slug);
  if (lines.some((l) => l.slug === 'mvp-build' && l.quantity >= 320)) {
    reasons.push({
      code: 'large_build',
      message: 'A platform-sized build is best scoped together on a call.',
    });
  }
  if (has('medtech-dash') && scope.options['medtech-dash']?.scale === 'enterprise_hospital') {
    reasons.push({
      code: 'enterprise_hospital',
      message: 'Hospital-scale deployments need a call to size them.',
    });
  }
  if ((scope.options['dispensary-os']?.branchCount ?? 0) > ESCALATION.maxBranches) {
    reasons.push({
      code: 'multi_branch',
      message: `More than ${ESCALATION.maxBranches} branches needs a tailored plan.`,
    });
  }
  if (totals.setupZar > ESCALATION.setupZar) {
    reasons.push({
      code: 'setup_threshold',
      message: 'The setup cost is large enough to review together.',
    });
  }
  if (totals.monthlyZar > ESCALATION.monthlyZar) {
    reasons.push({
      code: 'monthly_threshold',
      message: 'The monthly cost is large enough to review together.',
    });
  }
  return reasons;
}

/**
 * First-project discount: the setup hours re-priced from the base rate to the
 * launch rate, shown as its own negative line so it is never hidden in a rate.
 * Monthly retainer hours are not discounted.
 * @param {LineItem[]} lines
 * @returns {LineItem | null}
 */
export function newClientDiscount(lines) {
  const hours = lines
    .filter((l) => l.kind === 'setup' && l.unit === 'hour')
    .reduce((sum, l) => sum + l.quantity, 0);
  if (hours === 0) return null;
  const base = RATES[BASE_RATE].hourlyZar;
  const launch = RATES[NEW_CLIENT_RATE].hourlyZar;
  return {
    id: 'discount:new-client',
    slug: null,
    label: `New-client launch rate: R${launch}/hr instead of R${base}/hr (first project, confirmed on our call)`,
    kind: 'setup',
    quantity: hours,
    unit: 'hour',
    unitZar: launch - base,
    totalZar: hours * (launch - base),
  };
}

/**
 * @param {unknown} input any scope-like object; normalized first
 * @returns {Estimate}
 */
export function calculateEstimate(input) {
  const scope = normalizeScope(input);
  const itemLineItems = scope.selected.flatMap((slug) =>
    itemLines(getItem(slug), scope.options[slug])
  );
  const discount = scope.newClient ? newClientDiscount(itemLineItems) : null;
  const lineItems = discount ? [...itemLineItems, discount] : itemLineItems;
  const totals = sumTotals(lineItems);
  const vat = vatFor(totals);
  const escalationReasons = evaluateEscalation(scope, totals, lineItems);
  return {
    lineItems,
    totals,
    vat,
    totalsInclVat: {
      setupZar: totals.setupZar + vat.setupZar,
      monthlyZar: totals.monthlyZar + vat.monthlyZar,
    },
    escalationReasons,
    needsCall: escalationReasons.length > 0,
  };
}

/**
 * Cheapest configuration of an item, at the new-client rate: drives every
 * "From R…" label (the lowest price anyone can see).
 */
export function startingPrice(item) {
  const lines = itemLines(item, normalizeOptions(item));
  const discount = newClientDiscount(lines);
  return sumTotals(discount ? [...lines, discount] : lines);
}

/** Every catalog item has a starting price (used by tests). */
export const ALL_SLUGS = CATALOG.map((i) => i.slug);

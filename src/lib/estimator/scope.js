/**
 * Input checks for the estimator: the hand-written stand-in for go2tech's Zod
 * `scopeInputSchema`. Anything unknown is dropped, anything out of bounds is
 * clamped, anything missing gets the catalog default. Never throws.
 */
import { CATALOG, getItem } from '../../data/catalog.js';
import { ORGANIZATION_SCALES, PROBLEM_MAX, STEPPER_BOUNDS } from './constants.js';

/**
 * @typedef {{
 *   tierId?: string, skuBandId?: string, sizeId?: string, scale?: string,
 *   branchCount?: number, marketplaceCount?: number, appCount?: number,
 * }} ItemOptions
 *
 * @typedef {{
 *   selected: string[],
 *   problem: string,
 *   businessType: string,
 *   newClient: boolean,
 *   options: Record<string, ItemOptions>,
 * }} Scope
 */

/** @param {unknown} n @param {keyof typeof STEPPER_BOUNDS} field @param {number} fallback */
export function clampCount(n, field, fallback) {
  const { min, max } = STEPPER_BOUNDS[field];
  const v = typeof n === 'number' && Number.isFinite(n) ? Math.round(n) : fallback;
  return Math.min(max, Math.max(min, v));
}

/** @param {unknown} id @param {string[]} allowed */
const pick = (id, allowed) => (typeof id === 'string' && allowed.includes(id) ? id : allowed[0]);

/**
 * Full, valid options for one item (defaults filled in).
 * @param {import('../../data/catalog.js').CatalogItem} item
 * @param {ItemOptions} [raw]
 * @returns {ItemOptions}
 */
export function normalizeOptions(item, raw = {}) {
  const p = item.pricing;
  switch (p.model) {
    case 'tiered':
      return {
        tierId: pick(
          raw.tierId,
          p.tiers.map((t) => t.id)
        ),
      };
    case 'per_marketplace':
      return {
        marketplaceCount: clampCount(raw.marketplaceCount, 'marketplaceCount', 1),
        skuBandId: pick(
          raw.skuBandId,
          p.skuBands.map((b) => b.id)
        ),
      };
    case 'per_branch':
      return { branchCount: clampCount(raw.branchCount, 'branchCount', 1) };
    case 'org_scale':
      return { scale: pick(raw.scale, ORGANIZATION_SCALES) };
    case 'hosting_tier':
      return {
        tierId: pick(
          raw.tierId,
          p.tiers.map((t) => t.id)
        ),
        appCount: clampCount(raw.appCount, 'appCount', 1),
      };
    case 'hourly':
      return {
        sizeId: pick(
          raw.sizeId,
          p.sizes.map((s) => s.id)
        ),
      };
    default:
      return {};
  }
}

/**
 * @param {unknown} input
 * @returns {Scope}
 */
export function normalizeScope(input) {
  const raw = /** @type {Partial<Scope>} */ (input && typeof input === 'object' ? input : {});
  const wanted = Array.isArray(raw.selected) ? raw.selected : [];
  // Catalog order, de-duplicated, unknown slugs dropped.
  const selected = CATALOG.map((i) => i.slug).filter((slug) => wanted.includes(slug));
  const options = {};
  for (const slug of selected) {
    options[slug] = normalizeOptions(getItem(slug), raw.options?.[slug]);
  }
  return {
    selected,
    problem: typeof raw.problem === 'string' ? raw.problem.trim().slice(0, PROBLEM_MAX) : '',
    businessType: typeof raw.businessType === 'string' ? raw.businessType.slice(0, 60) : '',
    newClient: raw.newClient === true,
    options,
  };
}

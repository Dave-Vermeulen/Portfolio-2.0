/**
 * Estimator bounds and option ids. Catalog-free so UI and validation can share
 * them without pulling in prices. Ported from go2tech-website
 * `src/lib/scope-constants.ts` (trimmed to the products this site sells).
 */

export const STEPPER_BOUNDS = {
  branchCount: { min: 1, max: 500 },
  marketplaceCount: { min: 1, max: 3 },
  appCount: { min: 1, max: 50 },
};

export const ORGANIZATION_SCALES = ['practice', 'clinic_group', 'enterprise_hospital'];
export const ORGANIZATION_SCALE_LABELS = {
  practice: 'Single practice',
  clinic_group: 'Clinic group',
  enterprise_hospital: 'Hospital / enterprise',
};

export const WHATSAPP_TIER_IDS = ['starter', 'growth', 'scale'];
export const SKU_BAND_IDS = ['sku-500', 'sku-5k', 'sku-50k'];
export const HOSTING_TIER_IDS = ['small', 'medium', 'large'];
export const SIZE_IDS = ['small', 'medium', 'large'];

/** Business types offered as chips in the "Your problem" step. */
export const BUSINESS_TYPES = [
  'Retail / e-commerce',
  'Healthcare',
  'Dispensary / club',
  'Professional services',
  'Startup',
  'Non-profit / community',
  'Other',
];

export const PROBLEM_MAX = 1000;

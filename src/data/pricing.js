/**
 * Pricing config for /services and the estimator. The ONE place rates live:
 * the catalog prices setup work as hours × one of these rates, and the UI
 * derives every "From R…" label from the engine, never from typed copy.
 *
 * Adapted from go2tech-website (`src/content/catalog.ts`, `pricing-engine.ts`).
 */

/** 'placeholder' shows the "indicative pricing" badge; set 'final' once confirmed. */
export const PRICING_STATUS = 'placeholder';

/** @typedef {'launch' | 'standard'} RateTier */

/** @type {Record<RateTier, { label: string, hourlyZar: number, note: string }>} */
export const RATES = {
  launch: { label: 'Launch rate', hourlyZar: 299, note: 'Your first project with me' },
  standard: { label: 'Standard rate', hourlyZar: 450, note: 'Returning clients and retainers' },
};

/**
 * Every estimate is priced at the standard rate. The launch rate is never a
 * free choice: a visitor who says it's their first project gets a separate,
 * visible discount line, which Dawūd confirms on the call. No login needed,
 * and a returning client can't quietly pick the cheaper rate.
 */
export const BASE_RATE = 'standard';
export const NEW_CLIENT_RATE = 'launch';

/** `registered: false` → estimates say "VAT not charged". */
export const VAT = { rate: 0.15, registered: false };

/** Past these, the estimate says "Let's talk first" (go2tech's escalation rules). */
export const ESCALATION = { setupZar: 85_000, monthlyZar: 15_000, maxBranches: 5 };

export const QUOTE_VALID_DAYS = 14;

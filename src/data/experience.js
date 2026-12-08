/**
 * Work history facts, written ONCE (spec 2026-12-08-site-alignment). The
 * About timeline and every resume lens take org, dates and location from
 * here. Wording may differ per page; facts may not. `METRICS` lists every
 * number the site may claim (experience.test.js scans all copy for strays).
 *
 * ⚠️ Only facts Dawūd has supplied/confirmed. No referees, no banned names.
 */

/**
 * Organisations that get a link wherever their name appears in copy
 * (components/OrgText.jsx). One URL per org, here only.
 */
export const ORG_LINKS = {
  'GO2TECH Africa': 'https://go2tech.africa/',
};

/** Dawūd's founder role (confirmed 2026-12-08). */
export const FOUNDER_TITLE = 'Co-founder & CTO';
export const FOUNDER_ROLE = `${FOUNDER_TITLE}, GO2TECH Africa`;

/**
 * @typedef {{ org: string, period: string, location: string, mode: string }} Employer
 * @type {Record<'techGenius' | 'go2tech' | 'consulting', Employer>}
 */
export const EMPLOYERS = {
  techGenius: {
    org: 'Tech Genius',
    period: 'June 2025 – Present',
    location: 'Brackenfell, Cape Town',
    mode: 'Hybrid / remote',
  },
  go2tech: {
    org: 'GO2TECH Africa (2025 – Present) & MYinc (2026 – Present)',
    period: '2025 – Present',
    location: 'Cape Town',
    mode: 'Client-facing: on-site, hybrid & remote',
  },
  consulting: {
    org: 'Selected Clients & Ventures',
    period: 'April 2023 – May 2025',
    location: 'Cape Town',
    mode: 'Client-facing: on-site, hybrid & remote',
  },
};

/** "Brackenfell, Cape Town · Hybrid / remote" @param {Employer} e */
export const whereOf = (e) => `${e.location} · ${e.mode}`;

/**
 * Confirmed numbers (Dawūd, 2026-12-08). Use these exact figures in copy.
 * Cleanup: ~8 min/user by hand × 70–100 users per run = 9h20–13h20; the
 * batch script does a run in ~20 min (>95% faster).
 */
export const METRICS = {
  e2eSuites: '60+',
  releaseGain: '40%', // bug leakage & deployment cycle time
  cleanupManualPerUser: '8 minutes',
  cleanupUsersPerRun: '70–100',
  cleanupManualPerRun: '9–13 hours',
  cleanupScriptPerRun: '20 minutes',
  cleanupGain: 'over 95%',
  gmv: 'R1,000,000+',
  gmvDays: '3 days',
  fulfilment: '100%',
  go2hrUsers: '105',
  mediciEntities: '33',
  mediciGain: '70%',
  setupBefore: '45 minutes',
  setupAfter: 'under 5 minutes',
  promotionMonths: '7 months',
};

/** Every percentage the site may show. */
export const ALLOWED_PERCENTAGES = ['40%', '95%', '100%', '70%'];

/** @type {{ name: string, issuer: string, period?: string, note?: string }[]} */
export const CERTIFICATIONS = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    note: 'pursuing Google Cloud Professional certification',
  },
  {
    name: 'Introduction to Programming in Web Development',
    issuer: 'Code Your Future, London, UK',
    period: '2024 – 2025',
  },
  {
    name: 'Oracle Certified Associate (OCA), Java SE 8 Training',
    issuer: 'FreeThink Software Development / Manpower Group ZA',
    period: '2022 – 2023',
  },
  {
    name: 'N6 National Diploma in Mechanical Engineering',
    issuer: 'College of Cape Town',
    period: '2015 – 2017',
  },
];

/** "Name — Issuer (period)" @param {(typeof CERTIFICATIONS)[number]} c */
export const certificationLine = (c) =>
  `${c.name} — ${c.issuer}${c.period ? ` (${c.period})` : ''}${c.note ? ` · ${c.note}` : ''}`;

/**
 * Who Dawūd is and how to reach him: the ONE place for name, headline,
 * contact details and profile links (spec 2026-12-08-site-alignment).
 * Plain data (no JSX, no Vite-only APIs) so Node can read it at build time
 * (vite.config.js generates index.html meta + JSON-LD from it).
 *
 * Contact details here are intentionally public (CLAUDE.md directive 6).
 * `src/data/identity.test.js` fails if any of them is hard-coded elsewhere.
 */

export const SITE_URL = 'https://dawudvermeulen.vercel.app';

export const IDENTITY = {
  name: 'Dawūd Vermeulen',
  alternateNames: ['Dawud Vermeulen', 'Dave Vermeulen'],
  headline: 'Technical Builder & Delivery Lead',
  city: 'Cape Town',
  region: 'Western Cape',
  countryCode: 'ZA',
  location: 'Cape Town, South Africa',
  availability: 'Client on-site, hybrid & remote (SAST / UTC+2)',
  eligibility: "South African citizen (work-eligible) · Valid SA driver's licence & own transport",
  languages: ['English', 'Afrikaans', 'Arabic'],
};

export const CONTACT = {
  email: 'vermeulend002@gmail.com',
  phoneDisplay: '+27 60 616 9909',
  phoneTel: '+27606169909',
  /** wa.me wants digits only, international format. */
  whatsapp: '27606169909',
};

/** Cal.com event slugs. */
export const CAL_EVENTS = {
  coffee: 'dawud-vermeulen/letsgetcoffee',
  gametime: 'dawud-vermeulen/gametime',
};

/**
 * Public profiles. `key` picks the icon (components/profileIcons.js).
 * @typedef {{ key: string, label: string, handle: string, href: string }} Profile
 * @type {Profile[]}
 */
export const PROFILES = [
  {
    key: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/dawud-vermeulen',
    href: 'https://www.linkedin.com/in/dawud-vermeulen-99a94170/',
  },
  {
    key: 'github',
    label: 'GitHub',
    handle: '@Dave-Vermeulen',
    href: 'https://github.com/Dave-Vermeulen',
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    handle: CONTACT.phoneDisplay,
    href: `https://wa.me/${CONTACT.whatsapp}`,
  },
  {
    key: 'card',
    label: 'Digital business card',
    handle: 'dawuds.place',
    href: 'https://dawuds.place/',
  },
  { key: 'x', label: 'X (Twitter)', handle: '@davevermeul9', href: 'https://x.com/davevermeul9' },
  {
    key: 'instagram',
    label: 'Instagram',
    handle: '@dave_his_slave',
    href: 'https://www.instagram.com/dave_his_slave/',
  },
  {
    key: 'orcid',
    label: 'ORCID',
    handle: '0009-0009-4602-3543',
    href: 'https://orcid.org/0009-0009-4602-3543',
  },
];

/** @param {string} key */
export const profile = (key) => {
  const p = PROFILES.find((x) => x.key === key);
  if (!p) throw new Error(`Unknown profile "${key}"`);
  return p;
};

/** A repo URL on Dawūd's GitHub. @param {string} name */
export const githubRepo = (name) => `${profile('github').href}/${name}`;

/** @param {string[]} keys */
export const profiles = (keys) => keys.map(profile);

const qs = (params) => {
  const s = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&');
  return s ? `?${s}` : '';
};

/** @param {{ subject?: string, body?: string }} [m] */
export const mailtoLink = ({ subject, body } = {}) =>
  `mailto:${CONTACT.email}${qs({ subject, body })}`;

/** @param {string} [text] */
export const whatsappLink = (text) => `https://wa.me/${CONTACT.whatsapp}${qs({ text })}`;

export const telLink = `tel:${CONTACT.phoneTel}`;

/** @param {keyof typeof CAL_EVENTS} event @param {Record<string, string>} [params] */
export const calLink = (event, params = {}) => `https://cal.com/${CAL_EVENTS[event]}${qs(params)}`;

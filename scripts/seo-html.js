/**
 * Build-time SEO for index.html (no-JS crawlers, link previews): head meta
 * and JSON-LD generated from src/data, so they can never drift from the
 * site. Wired in vite.config.js (`seoHtml` plugin). RouteMeta.jsx updates
 * the same tags per route at runtime.
 */
import { CERTIFICATIONS, EMPLOYERS, ORG_LINKS } from '../src/data/experience.js';
import { CONTACT, IDENTITY, PROFILES, SITE_URL } from '../src/data/identity.js';
import { TECH_STACK } from '../src/data/profile.js';
import { ROUTE_META } from '../src/data/seo.js';

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const HOME = `${SITE_URL}/`;
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const X_HANDLE = PROFILES.find((p) => p.key === 'x')?.handle;

/** Head tags for the home page. */
function headTags() {
  const { title, description } = ROUTE_META['/'];
  const t = esc(title);
  const d = esc(description);
  return [
    `<link rel="canonical" href="${HOME}" />`,
    `<link rel="alternate" hreflang="en-ZA" href="${HOME}" />`,
    `<link rel="alternate" hreflang="x-default" href="${HOME}" />`,
    `<meta name="author" content="${esc(IDENTITY.name)}" />`,
    `<meta name="geo.region" content="ZA-WC" />`,
    `<meta name="geo.placename" content="${esc(IDENTITY.city)}" />`,
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${HOME}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${IDENTITY.name} — ${IDENTITY.headline}, ${IDENTITY.city}`)}" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:site_name" content="${esc(IDENTITY.name)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...(X_HANDLE
      ? [
          `<meta name="twitter:site" content="${X_HANDLE}" />`,
          `<meta name="twitter:creator" content="${X_HANDLE}" />`,
        ]
      : []),
  ].join('\n    ');
}

const org = (name) => ({ '@type': 'Organization', name });

/** schema.org ProfilePage → Person, plus WebSite. */
function jsonLd() {
  const orcid = PROFILES.find((p) => p.key === 'orcid');
  const person = {
    '@type': 'Person',
    '@id': `${HOME}#person`,
    name: IDENTITY.name,
    alternateName: IDENTITY.alternateNames,
    jobTitle: IDENTITY.headline,
    description: ROUTE_META['/'].description,
    url: HOME,
    image: OG_IMAGE,
    ...(orcid ? { identifier: orcid.href } : {}),
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: IDENTITY.city,
      addressRegion: IDENTITY.region,
      addressCountry: IDENTITY.countryCode,
    },
    knowsLanguage: IDENTITY.languages,
    knowsAbout: TECH_STACK.flatMap((g) => g.items.map((i) => i.label)),
    worksFor: [
      {
        ...org(EMPLOYERS.techGenius.org),
        address: { '@type': 'PostalAddress', addressLocality: 'Brackenfell', addressCountry: 'ZA' },
      },
      { ...org('GO2TECH Africa'), url: ORG_LINKS['GO2TECH Africa'] },
      org('MYinc'),
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: IDENTITY.headline,
      occupationLocation: { '@type': 'City', name: IDENTITY.city },
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Code Your Future',
        url: 'https://codeyourfuture.io/',
      },
      { '@type': 'EducationalOrganization', name: 'College of Cape Town' },
    ],
    sameAs: PROFILES.filter((p) => !['instagram', 'whatsapp'].includes(p.key)).map((p) => p.href),
    hasCredential: CERTIFICATIONS.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.name,
      recognizedBy: org(c.issuer),
    })),
  };
  const page = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: HOME,
    mainEntity: person,
  };
  const site = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${IDENTITY.name} — Portfolio`,
    url: HOME,
    inLanguage: 'en-ZA',
    author: { '@id': `${HOME}#person` },
  };
  // `<` escaped so data can never close the script element.
  const block = (o) =>
    `<script type="application/ld+json">${JSON.stringify(o).replaceAll('<', '\\u003c')}</script>`;
  return `${block(page)}\n    ${block(site)}`;
}

/** Fills the two placeholders in index.html. @param {string} html */
export function renderSeoHtml(html) {
  for (const marker of ['<!-- seo:head -->', '<!-- seo:jsonld -->'])
    if (!html.includes(marker)) throw new Error(`index.html is missing ${marker}`);
  return html.replace('<!-- seo:head -->', headTags()).replace('<!-- seo:jsonld -->', jsonLd());
}

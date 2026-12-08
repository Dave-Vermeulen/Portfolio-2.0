/**
 * Per-route SEO: unique title + description for every page. RouteMeta.jsx
 * applies these on navigation (title, description, canonical, OG, Twitter).
 * index.html carries the home values for crawlers that don't run JS.
 */

export const SITE_URL = 'https://dawudvermeulen.vercel.app';
export const SITE_NAME = 'Dawūd Vermeulen';

/** @type {Record<string, { title: string, description: string }>} */
export const ROUTE_META = {
  '/': {
    title: 'Dawūd Vermeulen — Full-Stack Developer & Technical Product Builder, Cape Town',
    description:
      'Cape Town full-stack developer and technical product builder. TypeScript, Next.js, tRPC, Zod, PostgreSQL and Playwright. Promoted from QA to developer in 7 months; co-founder of GO2TECH Africa.',
  },
  '/about': {
    title: 'About Dawūd Vermeulen — Career, Tech Stack & Credentials',
    description:
      'From QA, IT support and operations to full-stack development: career timeline, tech stack and tools, recent wins and credentials of Dawūd Vermeulen, Cape Town.',
  },
  '/project': {
    title: 'Projects — Dawūd Vermeulen',
    description:
      'Selected projects by Dawūd Vermeulen: full-stack builds, automation tools and client work in TypeScript, React, Python and Clojure.',
  },
  '/resume': {
    title: 'Resume — Dawūd Vermeulen (Full-Stack, Solutions Architect, Product Owner, QA)',
    description:
      'Download Dawūd Vermeulen’s CV for Full-Stack Product Engineer, Solutions Architect, Technical Product Owner or QA Engineer roles.',
  },
  '/services': {
    title: 'Services & ZAR Quote Estimator — Dawūd Vermeulen',
    description:
      'Websites, web apps, QA automation audits and product support in Cape Town and remote. Describe your problem and get an itemised estimate in rands.',
  },
  '/contact': {
    title: 'Contact Dawūd Vermeulen — Book a Call',
    description:
      'Get in touch with Dawūd Vermeulen about mid-level and senior product/engineering roles or a project. Book a call, email or WhatsApp.',
  },
};

export const NOT_FOUND_META = {
  title: 'Page not found — Dawūd Vermeulen',
  description: 'This page does not exist. Head back to the portfolio of Dawūd Vermeulen.',
};

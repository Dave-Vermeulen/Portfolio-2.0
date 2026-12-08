/**
 * Per-route SEO: unique title + description for every page. RouteMeta.jsx
 * applies these on navigation (title, description, canonical, OG, Twitter).
 * index.html gets the home values + JSON-LD at build time (vite.config.js,
 * scripts/seo-html.js) for crawlers that don't run JS.
 */
import { IDENTITY, SITE_URL } from './identity.js';

export { SITE_URL };
export const SITE_NAME = IDENTITY.name;
const N = IDENTITY.name;

/** @type {Record<string, { title: string, description: string }>} */
export const ROUTE_META = {
  '/': {
    title: `${N} — ${IDENTITY.headline} · ${IDENTITY.city}`,
    description: `${IDENTITY.city} technical builder & delivery lead: program delivery, full-stack engineering (TypeScript, Next.js, Python, PostgreSQL) and Playwright QA. Open to roles and projects.`,
  },
  '/about': {
    title: `About ${N} — Experience, Tech Stack & Credentials`,
    description: `How ${N} works, selected highlights, experience at Tech Genius, GO2TECH Africa and MYinc, tech stack and credentials. From operations and QA to delivery lead.`,
  },
  '/project': {
    title: `Projects — ${N}`,
    description: `Selected projects by ${N}: full-stack builds, automation tools and client work in TypeScript, React, Python and Clojure.`,
  },
  '/resume': {
    title: `Resume — ${N}, ${IDENTITY.headline}`,
    description: `${N}’s CV: technical program delivery, full-stack & automation engineering, and QA & test automation. Cape Town, on-site, hybrid or remote. Request the PDF by email.`,
  },
  '/services': {
    title: `Services & ZAR Quote Estimator — ${N}`,
    description:
      'Websites, web apps, QA automation audits and product support in Cape Town and remote. Describe your problem and get an itemised estimate in rands.',
  },
  '/contact': {
    title: `Contact ${N} — Book a Call`,
    description: `Get in touch with ${N} about a delivery, engineering or QA role, or a project. Book a call, email or WhatsApp.`,
  },
};

export const NOT_FOUND_META = {
  title: `Page not found — ${N}`,
  description: `This page does not exist. Head back to the portfolio of ${N}.`,
};

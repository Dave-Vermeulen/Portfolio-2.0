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
    title: 'Dawūd Vermeulen — Software Builder, Product & Delivery Lead, QA · Cape Town',
    description:
      'Cape Town software builder, technical product & delivery lead and QA-minded engineer. TypeScript, Next.js, Python, SQL/PostgreSQL and Playwright. Open to mid-level and senior roles.',
  },
  '/about': {
    title: 'About Dawūd Vermeulen — Experience, Tech Stack & Credentials',
    description:
      'How Dawūd Vermeulen works, selected highlights, tech stack and experience: from operations, IT support and QA to full-stack engineering and product delivery in Cape Town.',
  },
  '/project': {
    title: 'Projects — Dawūd Vermeulen',
    description:
      'Selected projects by Dawūd Vermeulen: full-stack builds, automation tools and client work in TypeScript, React, Python and Clojure.',
  },
  '/resume': {
    title: 'Resume — Dawūd Vermeulen, Technical Builder & Delivery Lead',
    description:
      'Dawūd Vermeulen’s CV: technical program delivery, full-stack & automation engineering, and QA & test automation. Cape Town, on-site, hybrid or remote. Request the PDF by email.',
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

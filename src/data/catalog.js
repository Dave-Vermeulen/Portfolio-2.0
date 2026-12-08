/**
 * What /services sells: ready-made products (from GO2TECH) and Dawūd's own
 * hourly services. Product copy and pricing models are adapted from
 * go2tech-website `src/content/catalog.ts`; setup work is priced as
 * hours × a rate from `src/data/pricing.js`.
 *
 * ⚠️ Hours and monthly amounts are PLACEHOLDERS until confirmed
 * (see PRICING_STATUS in pricing.js).
 */

/**
 * @typedef {'product' | 'service'} Category
 *
 * @typedef {{ id: string, label: string, upTo: number, monthlyZar: number }} Band
 * @typedef {{ id: string, label: string, fit: string, hours: number }} HourSize
 *
 * @typedef {(
 *   | { model: 'tiered', setupHours: number, unitLabel: string, tiers: Band[] }
 *   | { model: 'per_marketplace', setupHours: number, perMarketplaceMonthlyZar: number, skuBands: Band[] }
 *   | { model: 'per_branch', setupHoursPerBranch: number, monthlyPerBranchZar: number }
 *   | { model: 'org_scale', scales: Record<string, { setupHours: number, monthlyZar: number }> }
 *   | { model: 'hosting_tier', tiers: Array<{ id: string, label: string, fit: string, setupHours: number, monthlyZar: number }> }
 *   | { model: 'hourly', billing: 'setup' | 'monthly', sizes: HourSize[] }
 * )} PricingModel
 *
 * @typedef {{
 *   slug: string,
 *   name: string,
 *   category: Category,
 *   tagline: string,
 *   summary: string,
 *   highlights: string[],
 *   learnMore?: string,
 *   pricing: PricingModel,
 * }} CatalogItem
 */

/** @type {CatalogItem[]} */
export const CATALOG = [
  // ── Products (GO2TECH) ────────────────────────────────────────────────
  {
    slug: 'whatsapp-nlp',
    name: 'WhatsApp NLP Engine',
    category: 'product',
    tagline: 'Turn WhatsApp chats into orders, bookings and answers.',
    summary:
      "An AI assistant for South African and African businesses where customers live on WhatsApp. It captures orders, takes bookings and answers FAQs across South Africa's national languages, including mixed-language messages.",
    highlights: [
      'WhatsApp Business storefronts, catalogs and shops',
      'Order capture, bookings and FAQs such as opening hours',
      "South Africa's national languages, including mixed-language messages",
      'Your existing WhatsApp Business setup, or one we set up',
    ],
    pricing: {
      model: 'tiered',
      setupHours: 40,
      unitLabel: 'conversations/month',
      tiers: [
        { id: 'starter', label: 'Starter', upTo: 1000, monthlyZar: 1500 },
        { id: 'growth', label: 'Growth', upTo: 5000, monthlyZar: 3500 },
        { id: 'scale', label: 'Scale', upTo: 20000, monthlyZar: 8000 },
      ],
    },
  },
  {
    slug: 'dispensary-os',
    name: 'Trichome Dispensary OS',
    category: 'product',
    tagline: 'Members, stock, the books and staff in one system.',
    summary:
      'Trichome runs dispensaries, apothecaries, healthcare dispensaries and members-only social clubs: member subscriptions, POS, inventory, bookkeeping and staff scheduling, across one facility or many.',
    highlights: [
      'Member subscriptions with subscription gating',
      'POS, inventory and low-stock alerts',
      'Bookkeeping and staff scheduling',
      'One facility or many, managed from one place',
    ],
    pricing: { model: 'per_branch', setupHoursPerBranch: 32, monthlyPerBranchZar: 1800 },
  },
  {
    slug: 'medtech-dash',
    name: 'MedTech Dash',
    category: 'product',
    tagline: 'Waits, beds and operations on one board, with references, not names.',
    summary:
      'A live patient board and operations dashboard for private practices and clinics, adapted to each client: waits and triage levels, beds and discharge countdowns, and the numbers each role needs. Ward screens show patient references, not names.',
    highlights: [
      'A live board with waits and triage levels',
      'Bed occupancy, with a countdown to each discharge',
      'Operations views for each role',
      'Ward screens show references, not names',
    ],
    pricing: {
      model: 'org_scale',
      scales: {
        practice: { setupHours: 50, monthlyZar: 2500 },
        clinic_group: { setupHours: 150, monthlyZar: 7500 },
        enterprise_hospital: { setupHours: 400, monthlyZar: 22000 },
      },
    },
  },
  {
    slug: 'commerce-dash',
    name: 'Multi-Channel Commerce Dash',
    category: 'product',
    tagline: 'One dashboard for Takealot, Amazon SA and Makro.',
    summary:
      'Sales, orders, restock alerts and key commerce metrics from Takealot, Amazon SA and Makro in one view, kept current by live channel sync.',
    highlights: [
      'Live sync with Takealot, Amazon SA and Makro',
      'Sales, orders and standard metrics side by side',
      'Restock timing, with alerts before you run out',
      'Custom views on top of the defaults, set up for you',
    ],
    pricing: {
      model: 'per_marketplace',
      setupHours: 60,
      perMarketplaceMonthlyZar: 1200,
      skuBands: [
        { id: 'sku-500', label: 'Up to 500 SKUs', upTo: 500, monthlyZar: 900 },
        { id: 'sku-5k', label: 'Up to 5\u00a0000 SKUs', upTo: 5000, monthlyZar: 2400 },
        { id: 'sku-50k', label: 'Up to 50\u00a0000 SKUs', upTo: 50000, monthlyZar: 6000 },
      ],
    },
  },
  {
    slug: 'managed-hosting',
    name: 'Managed Cloud & Web-App Hosting',
    category: 'product',
    tagline: 'Your websites and web apps, hosted and run for you.',
    summary:
      'Your websites and web apps hosted and run at one all-in price per app, with the cloud cost included. Managed for you, monitored 24/7/365 and built to be fault-tolerant, on the cloud or managed host that fits your budget.',
    highlights: [
      'Managed for you, monitored 24/7/365, including public holidays',
      "Built to be fault-tolerant, so power cuts and outages don't cause data loss",
      'On the cloud or managed host that fits your budget',
      'One all-in price per app, in three tiers',
    ],
    pricing: {
      model: 'hosting_tier',
      tiers: [
        {
          id: 'small',
          label: 'Small',
          fit: 'A brochure site or a small online shop.',
          setupHours: 8,
          monthlyZar: 650,
        },
        {
          id: 'medium',
          label: 'Medium',
          fit: 'An online store or web app with steady traffic.',
          setupHours: 20,
          monthlyZar: 1800,
        },
        {
          id: 'large',
          label: 'Large',
          fit: 'Busy apps, or apps that need extra resilience.',
          setupHours: 50,
          monthlyZar: 4500,
        },
      ],
    },
  },

  // ── Services (Dawūd's hours) ─────────────────────────────────────────
  {
    slug: 'launch-site',
    name: 'Rapid Launch Website / Landing Page',
    category: 'service',
    tagline: 'A fast, findable site that turns visitors into leads.',
    summary:
      'A high-speed marketing site or landing page with full technical SEO, analytics and lead capture, built mobile-first and accessible.',
    highlights: [
      'Mobile-first, accessible design',
      'Technical SEO, sitemap and social previews',
      'Lead capture wired to your inbox',
      'Fast hosting set up for you',
    ],
    pricing: {
      model: 'hourly',
      billing: 'setup',
      sizes: [
        { id: 'small', label: 'Small', fit: 'One landing page', hours: 16 },
        { id: 'medium', label: 'Medium', fit: 'A 4–6 page site', hours: 32 },
        { id: 'large', label: 'Large', fit: 'A site with a blog or CMS', hours: 60 },
      ],
    },
  },
  {
    slug: 'mvp-build',
    name: 'Full-Stack Web App / MVP Build',
    category: 'service',
    tagline: 'Your idea, built end to end and ready for real users.',
    summary:
      'An end-to-end product build in TypeScript, React/Next.js and PostgreSQL: accounts and roles, the core workflow, admin tools and automated tests, delivered in short sprints.',
    highlights: [
      'TypeScript, Next.js, PostgreSQL, RBAC',
      'Automated tests from day one',
      'Weekly demos, short sprints',
      'Handover or ongoing support',
    ],
    pricing: {
      model: 'hourly',
      billing: 'setup',
      sizes: [
        { id: 'small', label: 'Small', fit: 'One core workflow', hours: 80 },
        { id: 'medium', label: 'Medium', fit: 'A few workflows + admin', hours: 160 },
        { id: 'large', label: 'Large', fit: 'Multi-role platform', hours: 320 },
      ],
    },
  },
  {
    slug: 'qa-audit',
    name: 'Architecture, Performance & QA Automation Audit',
    category: 'service',
    tagline: 'Find the risks, then put quality gates in place.',
    summary:
      'A review of your architecture, performance and accessibility, followed by Playwright end-to-end tests and CI quality gates so a failed check blocks the release.',
    highlights: [
      'Architecture and performance review',
      'Lighthouse and WCAG AA hardening',
      'Playwright E2E suite in your CI',
      'A written report with priorities',
    ],
    pricing: {
      model: 'hourly',
      billing: 'setup',
      sizes: [
        { id: 'small', label: 'Small', fit: 'One app', hours: 24 },
        { id: 'medium', label: 'Medium', fit: 'An app and its API', hours: 48 },
        { id: 'large', label: 'Large', fit: 'Several apps or a platform', hours: 96 },
      ],
    },
  },
  {
    slug: 'product-ops-support',
    name: 'Technical Product & Operations Support',
    category: 'service',
    tagline: 'A technical product owner on call, every month.',
    summary:
      'Product discovery, technical specs and roadmap work, plus workflow automation in Python, PowerShell and SQL, on a monthly retainer.',
    highlights: [
      'Discovery, specs and roadmap',
      'Workflow automation (Python, PowerShell, SQL)',
      'Release and delivery coordination',
      'Hours scale with your month',
    ],
    pricing: {
      model: 'hourly',
      billing: 'monthly',
      sizes: [
        { id: 'small', label: 'Light', fit: 'About a day a month', hours: 8 },
        { id: 'medium', label: 'Regular', fit: 'About a day a week', hours: 32 },
        { id: 'large', label: 'Embedded', fit: 'About half-time', hours: 80 },
      ],
    },
  },
];

/** @param {string} slug */
export function getItem(slug) {
  return CATALOG.find((item) => item.slug === slug);
}

export const PRODUCTS = CATALOG.filter((i) => i.category === 'product');
export const SERVICES = CATALOG.filter((i) => i.category === 'service');

/** Capabilities strip on /services. */
export const CAPABILITIES = [
  'Full-stack product engineering',
  'Solutions architecture',
  'Technical product ownership',
  'QA automation (Playwright, Vitest)',
  'Cloud & DevOps (AWS, GCP, Docker)',
  'Workflow automation (Python, PowerShell, SQL)',
  'Payments & logistics integrations',
  'Compliance & audit trails (POPIA)',
];

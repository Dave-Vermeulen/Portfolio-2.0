/**
 * Dawūd's profile copy: Home intro, About intro, wins, timeline and stack.
 * Content lives here (CLAUDE.md: content = data); components only render it.
 *
 * `**text**` marks an accent highlight (rendered by components/RichText.jsx).
 * ⚠️ No invented or inflated claims: only facts Dawūd has supplied.
 * Facts (dates, orgs, numbers) come from experience.js and identity.js.
 */
import {
  CERTIFICATIONS,
  EMPLOYERS,
  FOUNDER_ROLE,
  FOUNDER_TITLE,
  METRICS as M,
} from './experience.js';
import { IDENTITY } from './identity.js';

/** Home hero typewriter lines. */
export const HERO_LINES = [
  IDENTITY.headline,
  FOUNDER_ROLE,
  'Discovery → build → test → handover',
  'TypeScript · Next.js · Python · PostgreSQL',
  'Playwright test automation',
  'QA turned engineer',
  'Single dad, Capetonian 🇿🇦',
];

/** Who I'm open to work with (Home, Contact, SEO). */
const OPEN_TO =
  'Open to **mid-level and senior roles** in technical program and product delivery, full-stack and automation engineering, and QA, plus freelance builds through my [services](/services). Cape Town on-site, hybrid or remote.';

/** Contact page intro. */
export const CONTACT_INTRO =
  'Hiring for a **delivery, engineering or QA role**, or need something built? Email and WhatsApp are fastest, or book a call below.';

/** Home page — "Allow me to introduce myself". */
export const HOME_INTRO = [
  `I'm a Cape Town–based **${IDENTITY.headline.toLowerCase()}** and co-founder & CTO of GO2TECH Africa. I own delivery end to end (discovery, honest estimates, architecture, build, testing and handover) and I write the code, tests and automation myself.`,
  'Day to day I work in **TypeScript, Next.js, Python and PostgreSQL**, with **Playwright** keeping releases steady and cloud tooling (GCP, AWS, Docker, CI/CD) keeping them running.',
  OPEN_TO,
];

/** About page intro: the story, not a repeat of Home. */
export const ABOUT_INTRO = [
  `Hi, I'm **${IDENTITY.name}**. My path into tech ran through **operations, IT support and quality assurance**, and it still shapes how I build: start from the real user and business need, find the edge cases early, and ship systems that hold up in production.`,
  'Today I lead client and product delivery while staying hands-on in the code. I care about **clarity and durability**: clean schemas and contracts, early risk flags, and plain-language trade-offs, so stakeholders and engineers stay aligned without ceremony.',
];

/** About page — "How I work". */
export const HOW_I_WORK = [
  '**Ownership from discovery to handover:** rough goals become clear plans, realistic timelines and clean documentation',
  '**Plain-language trade-offs:** technical constraints, risks and options explained for technical and non-technical people alike',
  '**Quality baked in:** structured schemas, automated verification and root-cause debugging',
];

/** About page — "Selected highlights" (confirmed numbers: experience.js METRICS). */
export const WINS = [
  `Built release verification from zero to **${M.e2eSuites} Playwright E2E suites**, cutting bug leakage and deployment cycle time by **${M.releaseGain}**`,
  `Replaced **${M.cleanupManualPerRun}** of manual database cleanup per run with batch scripts that finish in about **${M.cleanupScriptPerRun}** (${M.cleanupGain} faster)`,
  `Supported a commerce launch that did **${M.gmv} in GMV within ${M.gmvDays}** at a ${M.fulfilment} fulfilment rate`,
];

export const ACTIVITIES = [
  'Raising my daughter',
  'Solo trail running in the Cape mountains',
  'Keeping my connection with Allah ﷻ',
  'Time by the ocean and reading',
  'Writing occasionally about Clojure, ADHD, and faith',
];

/**
 * Tech Stack & Tools, grouped. `icon` is a key into the icon map in
 * About/TechStack.jsx (items without one get a generic icon).
 * @type {{ group: string, items: { label: string, icon?: string }[] }[]}
 */
export const TECH_STACK = [
  {
    group: 'Product, Delivery & QA',
    items: [
      { label: 'Discovery & scoping', icon: 'discovery' },
      { label: 'Roadmap prioritization', icon: 'roadmap' },
      { label: 'User stories & acceptance criteria', icon: 'stories' },
      { label: 'Status / risk tracking', icon: 'risk' },
      { label: 'Test strategy', icon: 'strategy' },
      { label: 'Playwright E2E automation', icon: 'test' },
      { label: 'TestRail', icon: 'checklist' },
      { label: 'Jira', icon: 'jira' },
    ],
  },
  {
    group: 'Languages & Scripting',
    items: [
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'Python', icon: 'python' },
      { label: 'SQL', icon: 'sql' },
      { label: 'Clojure / ClojureScript', icon: 'clojure' },
      { label: 'PowerShell', icon: 'terminal' },
    ],
  },
  {
    group: 'Web, Backend & Data',
    items: [
      { label: 'React', icon: 'react' },
      { label: 'Next.js', icon: 'next' },
      { label: 'Node.js', icon: 'node' },
      { label: 'FastAPI', icon: 'fastapi' },
      { label: 'tRPC', icon: 'trpc' },
      { label: 'oRPC', icon: 'api' },
      { label: 'TanStack', icon: 'reactquery' },
      { label: 'Zod', icon: 'zod' },
      { label: 'React Hook Form', icon: 'rhf' },
      { label: 'MUI', icon: 'mui' },
      { label: 'PostgreSQL', icon: 'postgres' },
      { label: 'Drizzle ORM', icon: 'drizzle' },
      { label: 'CouchDB', icon: 'couchdb' },
      { label: 'PouchDB', icon: 'database' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Redis', icon: 'redis' },
    ],
  },
  {
    group: 'Cloud, Infrastructure & AI Tooling',
    items: [
      { label: 'Google Cloud', icon: 'gcp' },
      { label: 'AWS (Certified Cloud Practitioner)', icon: 'aws' },
      { label: 'Terraform', icon: 'terraform' },
      { label: 'Docker', icon: 'docker' },
      { label: 'CI/CD', icon: 'cicd' },
      { label: 'Git', icon: 'git' },
      { label: 'GitHub', icon: 'github' },
      { label: 'GitLab', icon: 'gitlab' },
      { label: 'Linux (Pop!_OS / Linux Mint)', icon: 'linux' },
      { label: 'VS Code', icon: 'vscode' },
      { label: 'Doom Emacs', icon: 'emacs' },
      { label: 'Claude', icon: 'claude' },
      { label: 'Gemini', icon: 'gemini' },
      { label: 'Aider', icon: 'terminal' },
    ],
  },
];

/**
 * Experience & selected work. `year` is optional (training has no single
 * date); `items` holds sub-entries (client work, certificates).
 * @typedef {{ year?: string, title: string, org: string, description?: string, items?: string[] }} TimelineEntry
 * @type {TimelineEntry[]}
 */
const { techGenius, go2tech, consulting } = EMPLOYERS;

export const TIMELINE = [
  {
    year: techGenius.period,
    title: 'Software Developer & QA Automation Lead',
    org: `${techGenius.org} · ${techGenius.location}`,
    description: `Promoted from QA to full-stack within ${M.promotionMonths}. Ship production modules in a TypeScript/Next.js Turborepo with PostgreSQL, Drizzle, role-based access control, Docker and CI/CD. Built the QA strategy and Playwright release verification from scratch, plus batch cleanup automation for the Azure database.`,
  },
  {
    year: go2tech.period,
    title: `${FOUNDER_TITLE} · Technical Program & Delivery Lead`,
    org: `${go2tech.org} · ${go2tech.location}`,
    items: [
      `**BhaiOnline:** discovery, payment and logistics integrations and rollout; ${M.gmv} GMV in ${M.gmvDays} at ${M.fulfilment} fulfilment.`,
      '**Dispensary ERP & compliance:** POS, restricted inventory, CRM and shift bookkeeping with member verification, access controls and audit trails (POPIA-aware).',
      `**GO2HR:** scoped, built and handed over an HR SaaS platform (${M.go2hrUsers} active users in early rollout).`,
      '**Client hosting:** web builds, cloud hosting and runbooks for SUN Party and The Blossoms Collective.',
    ],
  },
  {
    year: consulting.period,
    title: 'Technical Consultant & Automation Engineer',
    org: `${consulting.org} · ${consulting.location}`,
    items: [
      `**Medici Energy:** automated bookkeeping and reporting across ${M.mediciEntities} international entities (Python, NumPy, Excel VBA), cutting manual data entry by ${M.mediciGain}.`,
      "**g0g0's X Roads:** QA and launch readiness for QuranBook.com; web build for Sureco Trading (runner-up, 2024 Astron Energy Startup Pitch).",
      `**Pixel Faerie:** PowerShell workstation setup automation (${M.setupBefore} → ${M.setupAfter}), SQL reporting and infrastructure support.`,
    ],
  },
  {
    title: 'Training & Foundations',
    org: 'Certifications & education',
    items: CERTIFICATIONS.map(
      (c) => `**${c.name}** — ${c.issuer}${c.period ? ` (${c.period})` : ''}`
    ),
  },
];

/**
 * Web resume (/resume): one identity, three lenses. Wording comes from
 * Dawūd's supplied CVs (TPM, TPO, Solutions Architect, Full-Stack, QA);
 * facts (orgs, dates, places, certifications) come from experience.js so
 * they can't drift from the About page.
 * Spec: docs/superpowers/specs/2026-12-08-resume-page-design.md
 *
 * ⚠️ Public page: no referees' details, only Dawūd's own contact details.
 */
import {
  CERTIFICATIONS,
  EMPLOYERS,
  FOUNDER_TITLE,
  certificationLine,
  whereOf,
} from './experience.js';

/** @param {keyof typeof EMPLOYERS} key */
const job = (key) => {
  const e = EMPLOYERS[key];
  return { org: e.org, period: e.period, where: whereOf(e) };
};

/**
 * What a visitor can say they're hiring for when requesting the PDF.
 * Dawūd picks which PDF to send based on this (spec, 2026-12-08).
 */
export const CV_REQUEST_INTENTS = [
  'Technical program / delivery management',
  'Technical product ownership',
  'Solutions architecture',
  'Full-stack engineering',
  'QA / test automation',
  'Freelance or client project',
  'Something else',
];

/**
 * @typedef {{ role: string, org: string, period: string, where: string, bullets: string[] }} ResumeRole
 * @typedef {{ slug: string, label: string, title: string, summary: string,
 *   capabilities: { group: string, items: string }[], experience: ResumeRole[] }} ResumeLens
 */

/** @type {ResumeLens[]} First entry is the default lens. */
export const RESUME_LENSES = [
  {
    slug: 'program-delivery',
    label: 'Technical Program & Delivery',
    title: 'Technical Program Manager | Cloud Infrastructure, Client Delivery & Engineering Lead',
    summary:
      'Hands-on Technical Program Manager and builder experienced in owning client engagements end-to-end, from discovery, honest estimation, and technical architecture through implementation, production troubleshooting, and clean handover. Combines practical cloud infrastructure (GCP and AWS), Python/PowerShell automation, API integrations, and AI-assisted delivery (Claude, Gemini, Codex) with a calm, steady delivery cadence, clear status/decision/risk visibility, and practical leadership across teams and time zones.',
    capabilities: [
      {
        group: 'Client & Program Delivery',
        items:
          'Client discovery & scoping, honest effort estimation, status, decision & risk tracking, clear non-technical trade-offs, pre-sales scoping & PoCs, repeatable playbooks, runbooks & clean handovers',
      },
      {
        group: 'Product & Agile Delivery',
        items:
          'Product discovery, roadmap prioritization, Agile / Scrum, backlog management, user story mapping, technical specifications, release readiness & quality gates, stakeholder alignment',
      },
      {
        group: 'System & Data Architecture',
        items:
          'Monorepo design (Turborepo), relational data modeling, role-based access control (RBAC), compliance & audit trail design, payment & logistics integrations, multi-entity reporting pipelines',
      },
      {
        group: 'Team Leadership & Governance',
        items:
          'Workstream breakdown & delegation, code & deliverable review, unblocking engineers, steady delivery cadence, POPIA & access-control awareness',
      },
      {
        group: 'Cloud, IaC & DevOps',
        items:
          'Google Cloud Platform (GCP), AWS (Certified Cloud Practitioner), Terraform / Infrastructure as Code, Docker, CI/CD pipelines, Git / GitHub, IAM & role-based access control (RBAC)',
      },
      {
        group: 'Backend, Data & GenAI Stack',
        items:
          'Python, FastAPI, TypeScript, Node.js, Shell/PowerShell scripting, REST APIs, PostgreSQL, SQL, Redis, generative AI & LLM workflows (Claude, Gemini, LangChain/vector concepts), n8n automation',
      },
    ],
    experience: [
      {
        role: `${FOUNDER_TITLE} · Technical Program Manager & Lead Delivery Engineer`,
        ...job('go2tech'),
        bullets: [
          'Owned scope, deadlines, quality, and executive client communication across multiple commercial and compliance engagements, flagging risks and trade-offs early and steadily.',
          'BhaiOnline Platform (bhaionline.co.za): Led client discovery, payment and logistics API integrations, and cross-platform rollout, supporting R1,000,000+ in GMV within 3 days of launch at a 100% order fulfillment rate.',
          'Dispensary ERP & Compliance Platform: Translated strict regulatory and POPIA data-protection requirements into POS, restricted inventory, CRM, and shift-bookkeeping systems with digitized member verification, IAM/RBAC controls, and audit trails.',
          'GO2HR SaaS & Client Cloud Hosting: Scoped, built, and handed over an automated HR SaaS platform (105 active users in early rollout) alongside reliable cloud hosting, access controls, and runbooks for SUN Party (sunparty.co.za) and The Blossoms Collective.',
        ],
      },
      {
        role: 'Software Developer & QA Automation Lead',
        ...job('techGenius'),
        bullets: [
          'Earned promotion within 7 months by establishing practical QA playbooks and shipping production modules in a TypeScript/Next.js Turborepo monorepo using PostgreSQL, Drizzle ORM, Docker, CI/CD, and granular RBAC.',
          'Built repeatable automated release verification (60+ Playwright E2E suites and TestRail templates) that teammates can follow with ease, reducing bug leakage and deployment cycle times by 40%.',
          'Replaced manual Azure database cleanup (about 8 minutes per user, 70–100 users per run) with batch Python scripts that clear stale profiles, growing caches, past users and duplicate profiles in about 20 minutes, cutting 9–13 hours of work per run by over 95%, and diagnosed production and CI issues cleanly so fixes land without rework.',
        ],
      },
      {
        role: 'Technical Consultant & Automation Engineer',
        ...job('consulting'),
        bullets: [
          'Medici Energy: Automated multi-entity financial consolidation and bookkeeping pipelines across 33 international entities using Python, NumPy, and Excel VBA, reducing manual data entry friction by 70% while providing clear executive reporting.',
          "g0g0's X Roads: Owned launch readiness, QA playbooks, and handover documentation for QuranBook.com, and delivered the production web platform for Sureco Trading (Runner-Up, 2024 Astron Energy Startup Pitch).",
          'Pixel Faerie: Built PowerShell workstation provisioning automation (cutting setup time from 45 minutes to under 5 minutes), wrote SQL reporting queries, and supported cloud and infrastructure reliability.',
        ],
      },
    ],
  },
  {
    slug: 'full-stack',
    label: 'Full-Stack & Automation Engineering',
    title:
      'Full-Stack Product Engineer | TypeScript · Next.js · React · Node.js · PostgreSQL · Playwright',
    summary:
      'Full-Stack Product Engineer focused on end-to-end production delivery with TypeScript, Next.js, React, Node.js, and PostgreSQL. Experienced in shipping web and mobile applications, implementing role-based access control (RBAC), and building automated Playwright E2E test suites that cut deployment cycle times and bug leakage. Combines hands-on product execution with strong testing discipline to ship reliable features quickly.',
    capabilities: [
      {
        group: 'Languages & Frameworks',
        items:
          'TypeScript, JavaScript (ES6+), Next.js, React, Node.js, PHP, Python, PowerShell, SQL',
      },
      {
        group: 'Backend, Data & Auth',
        items:
          'PostgreSQL, Drizzle ORM, Zod, REST APIs, NextAuth.js, Role-Based Access Control (RBAC)',
      },
      {
        group: 'Frontend & State',
        items: 'TanStack Query, TanStack Table, Zustand, Tailwind CSS, Material UI (MUI)',
      },
      {
        group: 'QA, DevOps & Tooling',
        items:
          'Playwright (E2E), Jest, Vitest, TestRail, Turborepo monorepos, Docker, CI/CD pipelines, AWS, GCP, Git / GitHub, Jira',
      },
    ],
    experience: [
      {
        role: 'Full-Stack Engineer & QA Automation Lead',
        ...job('techGenius'),
        bullets: [
          'Promoted from QA to full-stack engineering within 7 months after building automated test coverage and shipping production features.',
          'Architect and deliver production modules inside a Turborepo monorepo using Next.js, TypeScript, Drizzle ORM, PostgreSQL, Zod, and TanStack with role-based access control.',
          'Built the QA testing strategy from scratch, configured TestRail, and wrote 60+ automated Playwright E2E test suites, reducing bug leakage and deployment cycle times by 40%.',
          'Built batch Python cleanup scripts for the Azure database that clear stale profiles, growing caches, past users and duplicate profiles for 70–100 users in about 20 minutes, replacing 9–13 hours of manual cleanup per run (over 95% faster).',
        ],
      },
      {
        role: `${FOUNDER_TITLE} · Lead Full-Stack Engineer & Technical Product Owner`,
        ...job('go2tech'),
        bullets: [
          'BhaiOnline Platform (bhaionline.co.za): Engineered e-commerce and logistics workflows, payment integrations, and cross-platform mobile rollouts supporting R1,000,000+ in GMV within 3 days of launch at a 100% order fulfillment rate.',
          'Dispensary ERP & Compliance Platform: Built POS, restricted inventory tracking, CRM, shift bookkeeping, and digitized member verification to prevent non-member revenue leakage and support audit trails.',
          'GO2HR SaaS Platform: Conceptualized and shipped an automated HR platform from discovery through deployment, reaching 105 active users in early rollout.',
          'Client & Community Builds: Delivered web applications and cloud hosting setups for SUN Party (sunparty.co.za) and The Blossoms Collective.',
        ],
      },
      {
        role: 'Software Developer & Automation Consultant',
        ...job('consulting'),
        bullets: [
          'Medici Energy: Automated multi-entity bookkeeping and financial reporting across 33 international entities using Python, NumPy, and Excel VBA, cutting manual data entry friction by 70%.',
          "g0g0's X Roads: Led QA workflows and launch readiness for QuranBook.com and delivered the web build for Sureco Trading (Runner-Up, 2024 Astron Energy Startup Pitch).",
          'Pixel Faerie: Automated workstation setups via PowerShell (cutting setup time from 45 minutes to under 5 minutes) and wrote SQL analytics queries.',
        ],
      },
    ],
  },
  {
    slug: 'qa',
    label: 'QA & Test Automation',
    title: 'QA Engineer | Playwright & TypeScript Test Automation, Functional & Regression Testing',
    summary:
      'Quality Assurance Engineer experienced in test strategy, functional, regression, smoke, and exploratory testing, and automated E2E test suites using Playwright and TypeScript. Works closely with developers, product owners, and delivery teams in Agile sprints to review acceptance criteria, catch edge cases early, log and triage bugs in Jira, and verify releases across CI/CD pipelines. Uses practical knowledge of React, Next.js, REST APIs, and SQL/PostgreSQL to inspect behavior, check data states, and support safe releases.',
    capabilities: [
      {
        group: 'Testing & Automation',
        items:
          'Playwright (E2E), Jest, Vitest, TestRail, functional, regression, smoke & exploratory testing, acceptance criteria & edge-case review, defect tracking & triage (Jira)',
      },
      {
        group: 'Web, API & Data Inspection',
        items:
          'TypeScript, JavaScript, React, Next.js, REST APIs, browser DevTools, SQL & PostgreSQL',
      },
      {
        group: 'Workflow, Scripting & Ops',
        items:
          'Git / GitHub, CI/CD pipelines, Docker, Python & PowerShell automation, Agile / Scrum',
      },
    ],
    experience: [
      {
        role: 'QA Automation Lead & Full-Stack Engineer',
        ...job('techGenius'),
        bullets: [
          'Designed the QA testing strategy, configured TestRail, and wrote 60+ automated Playwright E2E test suites, reducing bug leakage and deployment cycle times by 40%.',
          'Partnered with engineering and product teams to clarify requirements, spot edge cases, verify fixes, and support release confidence across sprints.',
          'Wrote batch Python cleanup scripts for the Azure database that clear stale profiles, growing caches, past users and duplicate profiles for 70–100 users in about 20 minutes, replacing 9–13 hours of manual cleanup per run (over 95% faster).',
          'Expanded into contributing full-stack features in a Turborepo monorepo using Next.js, TypeScript, Drizzle ORM, PostgreSQL, Zod, and TanStack with role-based access control.',
        ],
      },
      {
        role: `${FOUNDER_TITLE} · Technical Product Owner & Full-Stack Engineer`,
        ...job('go2tech'),
        bullets: [
          'BhaiOnline Platform (bhaionline.co.za): Verified payment, order fulfillment, and cross-platform mobile flows supporting R1,000,000+ in GMV within 3 days of launch at a 100% order fulfillment rate.',
          'Dispensary ERP & Compliance Platform: Tested and verified POS, restricted inventory, CRM, shift-bookkeeping, and member-verification workflows along with audit trails to prevent compliance and revenue leakage.',
          'GO2HR SaaS Platform: Supported end-to-end validation and rollout of an automated HR platform reaching 105 active users in early release.',
          'Client & Community Platforms: Supported testing, deployment, and cloud hosting setups for SUN Party (sunparty.co.za) and The Blossoms Collective.',
        ],
      },
      {
        role: 'Technical Consultant & Software Developer',
        ...job('consulting'),
        bullets: [
          'Medici Energy: Validated and automated multi-entity bookkeeping and financial reporting across 33 international entities using Python, NumPy, and Excel VBA, cutting manual data entry friction by 70%.',
          "g0g0's X Roads: Led QA workflows and launch documentation for QuranBook.com and delivered a web build for Sureco Trading (Runner-Up, 2024 Astron Energy Startup Pitch).",
          'Pixel Faerie: Automated workstation setup via PowerShell (cutting setup time from 45 minutes to under 5 minutes) and wrote SQL queries to check data accuracy.',
        ],
      },
    ],
  },
];

/** Shared by every lens. */
export const RESUME_CERTIFICATIONS = CERTIFICATIONS.map(certificationLine);

export const DEFAULT_LENS = RESUME_LENSES[0].slug;

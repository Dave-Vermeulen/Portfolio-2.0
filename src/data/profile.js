/**
 * Dawūd's profile copy: Home intro, About intro, wins, timeline and stack.
 * Content lives here (CLAUDE.md: content = data); components only render it.
 *
 * `**text**` marks an accent highlight (rendered by components/RichText.jsx).
 * ⚠️ No invented or inflated claims: only facts Dawūd has supplied.
 */

/** Home page — "Allow me to introduce myself". */
export const HOME_INTRO = [
  "I'm a Cape Town–based **full-stack developer and technical product builder** with a background in **QA, IT support, and operations**. I joined **Tech Genius** as a software tester, built their automated testing setup from scratch, and moved into software development **seven months later**.",
  'I ship full-stack features on a production **TypeScript and Next.js** codebase — working across tRPC routers, CouchDB and PouchDB data layers, Zod input schemas, and React frontends with MUI and React Hook Form inside a Turborepo monorepo with Docker builds and role-based access control.',
  'My engineering preference is **contract-first and schema-driven**: Zod schemas and Drizzle with PostgreSQL as the source of truth, deriving TypeScript types end-to-end so the compiler catches drift before runtime.',
  "Outside day-to-day delivery, I've co-founded **GO2TECH Africa** (acquired by MYinc in 2026), led product and platform delivery on high-volume commerce and compliance builds, and worked on practical automation pipelines. Open to **mid-level and senior product/engineering opportunities** — hybrid in Cape Town or remote.",
];

/** About page intro paragraphs. */
export const ABOUT_INTRO = [
  "Hi, I'm **Dawūd Vermeulen** — a full-stack developer and technical product builder based in **Cape Town, South Africa**. I came up through QA, IT support, and operations before moving into full-time software development and product delivery.",
  'I ship on a production **TypeScript, Next.js, tRPC, and CouchDB** stack at Tech Genius, write Zod validation schemas, and maintain the Playwright end-to-end test suite I built during my QA days. On personal and product builds, I lean into **TypeScript, PostgreSQL, Drizzle ORM, Zod, and React** — keeping compile-time checks loud and runtime surprises quiet.',
  'Philosophy: **Contract-first and clean architecture**. Schemas and data models serve as the single source of truth so types stay aligned across the stack, keeping systems simple, predictable, and easy to maintain.',
];

export const WINS = [
  'Promoted from Software Tester to Developer at Tech Genius in 7 months',
  'Built a Playwright E2E test suite from zero to 60+ automated test cases, cutting regression friction and bug leakage',
  'Co-founded GO2TECH Africa (acquired by MYinc in 2026) and supported platform delivery for BhaiOnline (bhaionline.co.za), crossing R1M+ in early GMV',
  'Built practical automation tools across HR (GO2HR), compliance/ERP workflows, and multi-entity reporting',
];

export const ACTIVITIES = [
  'Raising my daughter',
  'Trail running solo in the Cape mountains',
  'Keeping my connection with Allah ﷻ',
  'The beach — sun, a good book, dips in the Atlantic',
  'Writing on Normally 🍋 about Clojure, ADHD, and faith',
];

export const QUOTE = {
  text: "How did it get so late so soon? It's night before it's afternoon. December is here before it's June. My goodness how the time has flewn. How did it get so late so soon?",
  author: 'Dr. Seuss',
};

/**
 * Tech Stack & Tools, grouped. `icon` is a key into the icon map in
 * About/TechStack.jsx (items without one get a generic icon).
 * @type {{ group: string, items: { label: string, icon?: string }[] }[]}
 */
export const TECH_STACK = [
  {
    group: 'Languages & Runtime',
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
    group: 'Frontend & Full-Stack',
    items: [
      { label: 'React', icon: 'react' },
      { label: 'Next.js', icon: 'next' },
      { label: 'tRPC', icon: 'trpc' },
      { label: 'oRPC', icon: 'api' },
      { label: 'TanStack', icon: 'reactquery' },
      { label: 'Zod', icon: 'zod' },
      { label: 'React Hook Form', icon: 'rhf' },
      { label: 'MUI', icon: 'mui' },
      { label: 'Tailwind / HTML / CSS', icon: 'tailwind' },
    ],
  },
  {
    group: 'Databases & Data',
    items: [
      { label: 'PostgreSQL', icon: 'postgres' },
      { label: 'Drizzle ORM', icon: 'drizzle' },
      { label: 'CouchDB', icon: 'couchdb' },
      { label: 'PouchDB', icon: 'database' },
      { label: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    group: 'Testing & QA',
    items: [
      { label: 'Playwright', icon: 'test' },
      { label: 'Jest', icon: 'jest' },
      { label: 'Vitest', icon: 'vitest' },
      { label: 'TestRail', icon: 'checklist' },
      { label: 'Jira', icon: 'jira' },
    ],
  },
  {
    group: 'Infrastructure, Tooling & Editors',
    items: [
      { label: 'Git', icon: 'git' },
      { label: 'GitHub', icon: 'github' },
      { label: 'GitLab', icon: 'gitlab' },
      { label: 'Turborepo', icon: 'turborepo' },
      { label: 'Docker', icon: 'docker' },
      { label: 'Vercel', icon: 'vercel' },
      { label: 'AWS', icon: 'aws' },
      { label: 'Linux (Pop!_OS / Linux Mint)', icon: 'linux' },
      { label: 'VS Code', icon: 'vscode' },
      { label: 'Doom Emacs', icon: 'emacs' },
      { label: 'Terminal AI coding agents', icon: 'terminal' },
    ],
  },
];

/**
 * @typedef {{ year: string, title: string, org: string, description: string }} TimelineEntry
 * @type {TimelineEntry[]}
 */
export const TIMELINE = [
  {
    year: 'Jan 2026 – Present',
    title: 'Software Developer',
    org: 'Tech Genius · Brackenfell',
    description:
      'Promoted from Software Tester after 7 months. Ship feature modules end-to-end on a production TypeScript Next.js codebase — tRPC routers, CouchDB/PouchDB queries, Zod schemas, React/MUI frontends, and role-based access control within a Turborepo monorepo, Docker, and CI/CD workflows.',
  },
  {
    year: 'Jun 2025 – Jan 2026',
    title: 'Software Tester',
    org: 'Tech Genius · Brackenfell',
    description:
      'Joined as the first tester on a production agile team. Built the QA setup from scratch — test strategy, Playwright E2E automation, TestRail, and defect workflows — delivering 60+ automated tests and a database cleanup script that saved hours of manual sprint overhead.',
  },
  {
    year: '2025 – 2026',
    title: 'Co-Founder & CTO',
    org: 'GO2TECH Africa (Acquired by MYinc)',
    description:
      'Co-founded and led technical architecture and product delivery for SME automation and web platforms, transitioning into work with MYinc and supporting commerce and operational builds including BhaiOnline and GO2HR.',
  },
  {
    year: 'Sep 2024 – May 2025',
    title: 'Technical Consultant',
    org: "g0g0's X Roads",
    description:
      'Led QA workflows and launch readiness for QuranBook.com and delivered web and digital transformation work for Sureco Trading (Runner-Up, 2024 Astron Energy Startup Pitch Competition).',
  },
  {
    year: 'Apr 2024 – Jan 2025',
    title: 'ITP in Web Development',
    org: 'Code Your Future · London',
    description:
      'Completed the web development programme remotely from Cape Town covering JavaScript, Python, HTML, CSS, Git, and Agile/Kanban workflows.',
  },
  {
    year: 'Apr 2024 – Sep 2024',
    title: 'IT Support Specialist',
    org: 'Pixel Faerie · Cape Town',
    description:
      'Automated desktop cleanup via PowerShell (cutting setup time from ~45 minutes to under 5 minutes), supported cloud migration and infrastructure reliability, and wrote SQL queries for reporting.',
  },
  {
    year: 'Apr 2023 – Aug 2023',
    title: 'Prompt Engineer & Junior Full-Stack Developer',
    org: 'Medici Energy · Cape Town',
    description:
      'Automated multi-entity bookkeeping and reporting across 33 international entities using Python, NumPy, and Excel VBA (cutting manual data entry friction by ~70%), alongside Magento 2 / PHP work and deployment support.',
  },
  {
    year: 'Jun 2022 – Jan 2023',
    title: 'Java SE 8 OCA Certification',
    org: 'FreeThink Software Dev · Manpower Group ZA',
    description:
      'Covered Java fundamentals, REST APIs, version control, and Jira, building BlackoutAPI as a capstone project.',
  },
];

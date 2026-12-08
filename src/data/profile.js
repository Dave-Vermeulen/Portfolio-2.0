/**
 * Dawūd's profile copy: Home intro, About intro, wins, timeline and stack.
 * Content lives here (CLAUDE.md: content = data); components only render it.
 *
 * `**text**` marks an accent highlight (rendered by components/RichText.jsx).
 * ⚠️ No invented or inflated claims: only facts Dawūd has supplied.
 */

/** Home page — "Allow me to introduce myself". */
export const HOME_INTRO = [
  "I'm a Cape Town–based **software builder, technical product & delivery lead, and QA-minded engineer**. I started in **operations, IT support, and quality assurance** before moving into full-stack engineering and owning end-to-end product and client delivery.",
  'Day to day, I work across **TypeScript, Next.js, Python, SQL/PostgreSQL**, and modern web and cloud tooling—building reliable features, automating repetitive workflows, and keeping releases steady with clear specs, testing, and tight feedback loops.',
  'I care about **clarity and durability**: clean schemas and contracts, honest estimates, early risk flags, and straightforward communication so stakeholders and engineers stay aligned without unnecessary ceremony.',
  'Open to **mid-level and senior roles** across product management, full-stack engineering, cloud/automation delivery, and QA—hybrid in Cape Town or remote.',
];

/** About page intro paragraphs. */
export const ABOUT_INTRO = [
  "Hi, I'm **Dawūd Vermeulen** — a Cape Town–based builder who combines **hands-on engineering, quality discipline, and end-to-end delivery ownership**.",
  "My path into tech came through **operations, IT support, and quality assurance**, which shaped how I approach every build: start with real user and business needs, surface edge cases and bottlenecks early, and ship systems that hold up in production. Whether I'm scoping a feature, untangling data and API flows, writing automated tests, or guiding a build toward a deadline, I focus on **practical outcomes over busywork**.",
];

/** About page — "How I work". */
export const HOW_I_WORK = [
  '**Ownership from discovery to handover:** turning rough goals into clear plans, realistic timelines, and clean documentation',
  '**Plain-language trade-offs:** translating technical constraints, risks, and options clearly for both technical and non-technical stakeholders',
  '**Quality baked in:** using structured schemas, automated verification, and disciplined debugging so problems get solved at the root',
];

/** About page — "Selected highlights". */
export const WINS = [
  'Scaled a Playwright end-to-end test suite from zero to 60+ automated suites, cutting regression friction and release cycle times',
  'Helped drive commercial and operational rollouts across commerce, HR, compliance, and multi-entity reporting workflows',
  'Built automation scripts and data pipelines in Python, SQL, and PowerShell that eliminated hours of manual work',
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
export const TIMELINE = [
  {
    year: 'Jun 2025 – Present',
    title: 'Software Developer & QA Automation Lead',
    org: 'Tech Genius · Brackenfell, Cape Town',
    description:
      'Shipped production features in a TypeScript/Next.js Turborepo codebase using structured schemas, role-based access control, Docker, and CI/CD. Built 60+ automated Playwright E2E test suites and Python database cleanup scripts to speed up release verification and developer workflows.',
  },
  {
    year: '2025 – Present',
    title: 'Technical Product & Delivery Lead',
    org: 'GO2TECH Africa (2025 – present) · MYinc (2026 – present) · Cape Town',
    description:
      'Owned product scope, delivery milestones, and stakeholder alignment across commercial, HR, and compliance platforms—including high-volume commerce rollout support (R1M+ GMV in 3 days on BhaiOnline), GO2HR, and compliance/ERP workflows.',
  },
  {
    year: '2023 – 2025',
    title: 'Technical Consultant & Developer',
    org: 'Selected Clients & Ventures · Cape Town',
    items: [
      '**Medici Energy:** Automated multi-entity financial and bookkeeping workflows across 33 international entities using Python, NumPy, and Excel VBA, reducing manual data entry by ~70%.',
      "**g0g0's X Roads:** Led QA workflows and launch readiness for QuranBook.com and delivered web work for Sureco Trading.",
      '**Pixel Faerie:** Built PowerShell workstation setup automation (cutting setup time from ~45 minutes to under 5 minutes), SQL reporting queries, and infrastructure support.',
    ],
  },
  {
    title: 'Training & Foundations',
    org: 'Certifications & education',
    items: [
      'AWS Certified Cloud Practitioner — Amazon Web Services',
      'Introduction to Programming in Web Development — Code Your Future',
      'Java SE 8 OCA Training — FreeThink Software Development / Manpower Group ZA',
      'N6 National Diploma in Mechanical Engineering — College of Cape Town',
    ],
  },
];

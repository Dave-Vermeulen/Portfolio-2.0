import notesApp from '../Assets/Projects/notesApp.webp';
import lemonade from '../Assets/Projects/lemonade.webp';
import justForToday from '../Assets/Projects/justForToday.webp';
import QA_testing from '../Assets/Projects/QA_testing.webp';
import gmail_inbox_cleaner from '../Assets/Projects/gmail_inbox_cleaner.webp';
import prayerTimes from '../Assets/Projects/prayerTimes.webp';
import bhaionline from '../Assets/Projects/bhaionline.webp';
import sunparty from '../Assets/Projects/sunparty.webp';
import { FOUNDER_TITLE, METRICS as M } from './experience.js';
import { githubRepo } from './identity.js';

/** Status pill per project (agreed 2026-12-08). */
export const PROJECT_STATUS = {
  production: 'Production',
  client: 'Client work',
  learning: 'Learning project',
};

/**
 * @typedef {Object} Project
 * @property {string} slug
 * @property {keyof typeof PROJECT_STATUS} status
 * @property {string} title
 * @property {string} description
 * @property {string[]} tags
 * @property {string} [img] screenshot; omitted = branded placeholder
 * @property {string} [role] Dawūd's role
 * @property {string} [outcome] one headline result (confirmed facts only)
 * @property {string} [note] e.g. "Demo coming soon"
 * @property {string} [ghLink]
 * @property {string} [demoLink] live site or demo
 * @property {boolean} [featured]
 */

/**
 * Ordered: production and client work first. Facts come from Dawūd's CVs
 * (experience.js METRICS) and the live sites; no invented claims.
 * @type {Project[]}
 */
export const PROJECTS = [
  {
    slug: 'bhaionline',
    status: 'production',
    img: bhaionline,
    title: 'BhaiOnline',
    role: 'Lead full-stack engineer & technical product owner',
    description:
      'Web and mobile commerce platform: online ordering, payment-gateway and logistics integrations, and a cross-platform app rollout (App Store and Google Play).',
    outcome: `${M.gmv} in GMV within ${M.gmvDays} of launch, ${M.fulfilment} order fulfilment`,
    tags: ['E-commerce', 'Payments', 'Mobile'],
    demoLink: 'https://www.bhaionline.co.za/',
    featured: true,
  },
  {
    slug: 'trichome',
    status: 'production',
    title: 'Trichome',
    role: 'Lead engineer & product owner',
    description:
      'Dispensary ERP and compliance platform: point of sale, restricted inventory, CRM and shift bookkeeping, with digital member verification, role-based access and audit trails (POPIA-aware).',
    outcome: 'Member verification that stops non-member revenue leakage',
    note: 'Public demo coming soon',
    tags: ['ERP', 'Compliance', 'POS'],
    featured: true,
  },
  {
    slug: 'go2tech-africa',
    status: 'production',
    title: 'GO2TECH Africa',
    role: FOUNDER_TITLE,
    description:
      'The technology company I co-founded: the team behind BhaiOnline, the Trichome dispensary platform and the GO2HR SaaS.',
    note: 'New site launching soon',
    tags: ['Company', 'Web'],
    featured: true,
  },
  {
    slug: 'sun-party',
    status: 'client',
    img: sunparty,
    title: 'SUN Party',
    role: 'Web build, cloud hosting & runbooks',
    description:
      'Website for the SUN Party (Sizwe Ummah Nation): manifesto, leadership, news and events, delivered with cloud hosting and handover runbooks.',
    tags: ['Web', 'Hosting'],
    demoLink: 'https://sunparty.co.za/',
  },
  {
    slug: 'prayer-times',
    status: 'learning',
    img: prayerTimes,
    title: 'Islamic Prayer Times',
    description:
      'A sunset-coloured dashboard delivering accurate Islamic prayer times for Cape Town — updated daily via the Aladhan API. Auto-refreshing times, Prophet ﷺ dua with Arabic/English display, pure ClojureScript, no build steps, no drama.',
    tags: ['Clojure', 'ClojureScript', 'API'],
    ghLink: githubRepo('Prayer-Times'),
    demoLink: 'https://solaahtimes.vercel.app/',
    featured: true,
  },
  {
    slug: 'step-work',
    status: 'learning',
    img: justForToday,
    title: 'StepWork',
    description:
      'A 12-Step inspired app for individuals from the rooms. Tracks step work progress bit by bit — designed around the real cadence of recovery and a healthy routine.',
    tags: ['Clojure', 'Recovery', 'Productivity'],
    ghLink: githubRepo('Just_For_Today'),
    featured: true,
  },
  {
    slug: 'normally-blog',
    status: 'learning',
    img: lemonade,
    title: 'Normally 🍋',
    description:
      'My blog — "accounts of a human being\'s spiritual experience." Demystifying ADHD, Islam, and the joy of functional programming. Built in Clojure because it is the most enjoyable language 🫶🏾.',
    tags: ['Clojure', 'Blog', 'Writing'],
    ghLink: githubRepo('Lemonade'),
    featured: true,
  },
  {
    slug: 'go-dope',
    status: 'learning',
    img: justForToday,
    title: 'Go Dope',
    description:
      'A dopamine wellness journal — a Clojure side-project for tracking the small habits that move the needle on ADHD-adjacent focus. Built for an audience of one, maybe two.',
    tags: ['Clojure', 'Wellness', 'ADHD'],
    ghLink: githubRepo('go-dope'),
  },
  {
    slug: 'brag-diary',
    status: 'learning',
    img: notesApp,
    title: 'Brag Diary',
    description:
      'A Python CLI for developers to log wins, shipped features, and notable PRs. Performance-review fuel — so you never stare at a blank doc in October.',
    tags: ['Python', 'CLI', 'Productivity'],
    ghLink: githubRepo('Brag-Diary'),
  },
  {
    slug: 'qa-testing',
    status: 'learning',
    img: QA_testing,
    title: "Noob's Guide to QA Testing",
    description:
      'A practical guide to quality assurance — manual testing with TestRail and automation with Jest, against a small Express.js API. Written for folks coming into QA cold.',
    tags: ['Jest', 'Express', 'QA', 'Teaching'],
    ghLink: githubRepo('QA-Testing'),
  },
  {
    slug: 'notes-app',
    status: 'learning',
    img: notesApp,
    title: 'Notes App',
    description:
      'iOS-style notes with CRUD operations, persisted in local storage. Built to nail React state + Tailwind fundamentals before moving on.',
    tags: ['React', 'Tailwind', 'localStorage'],
    ghLink: githubRepo('Notes-App'),
  },
  {
    slug: 'gmail-cleaner',
    status: 'learning',
    img: gmail_inbox_cleaner,
    title: 'WhatsApp Chatbot',
    description:
      'A chatbot built with Python, Flask and the WhatsApp Business API. Responds to user messages with predefined flows; v2 adds NLU via Dialogflow.',
    tags: ['Python', 'Flask', 'WhatsApp API'],
    ghLink: 'https://gitlab.com/noortech/WhatsApp_Chatbot',
  },
];

export const ALL_TAGS = [...new Set(PROJECTS.flatMap((p) => p.tags))].sort();

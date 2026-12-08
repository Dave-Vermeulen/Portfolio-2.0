import { DiPython, DiReact } from 'react-icons/di';
import { FaAws } from 'react-icons/fa';
import {
  SiApachecouchdb,
  SiClaude,
  SiFastapi,
  SiGithubactions,
  SiGooglecloud,
  SiGooglegemini,
  SiNodedotjs,
  SiRedis,
  SiTerraform,
  SiClojure,
  SiDocker,
  SiDrizzle,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGnuemacs,
  SiJavascript,
  SiJest,
  SiJira,
  SiLinux,
  SiMui,
  SiNextdotjs,
  SiPostgresql,
  SiReacthookform,
  SiReactquery,
  SiSupabase,
  SiTailwindcss,
  SiTrpc,
  SiTurborepo,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiZod,
} from 'react-icons/si';
import {
  TbAlertTriangle,
  TbApi,
  TbBrandVscode,
  TbChecklist,
  TbCode,
  TbDatabase,
  TbListCheck,
  TbMap2,
  TbSearch,
  TbSql,
  TbTerminal2,
  TbTargetArrow,
  TbTestPipe,
} from 'react-icons/tb';
import { TECH_STACK } from '../../data/profile.js';
import styles from './About.module.css';

/** Icon per `icon` key in TECH_STACK; anything unmapped gets TbCode. */
const ICONS = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: DiPython,
  sql: TbSql,
  clojure: SiClojure,
  terminal: TbTerminal2,
  react: DiReact,
  next: SiNextdotjs,
  trpc: SiTrpc,
  api: TbApi,
  reactquery: SiReactquery,
  zod: SiZod,
  rhf: SiReacthookform,
  mui: SiMui,
  tailwind: SiTailwindcss,
  postgres: SiPostgresql,
  drizzle: SiDrizzle,
  couchdb: SiApachecouchdb,
  database: TbDatabase,
  supabase: SiSupabase,
  test: TbTestPipe,
  jest: SiJest,
  vitest: SiVitest,
  checklist: TbChecklist,
  jira: SiJira,
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,
  turborepo: SiTurborepo,
  docker: SiDocker,
  vercel: SiVercel,
  aws: FaAws,
  linux: SiLinux,
  vscode: TbBrandVscode,
  emacs: SiGnuemacs,
  discovery: TbSearch,
  roadmap: TbMap2,
  stories: TbListCheck,
  risk: TbAlertTriangle,
  strategy: TbTargetArrow,
  node: SiNodedotjs,
  fastapi: SiFastapi,
  redis: SiRedis,
  gcp: SiGooglecloud,
  terraform: SiTerraform,
  cicd: SiGithubactions,
  claude: SiClaude,
  gemini: SiGooglegemini,
};

/** "Tech Stack & Tools" — grouped, from src/data/profile.js. */
export default function StackTools() {
  return (
    <div className={styles.stackTiers}>
      {TECH_STACK.map(({ group, items }) => (
        <section key={group} className={`${styles.stackTier} reveal`} aria-label={group}>
          <h3 className={styles.stackTierLabel}>{group}</h3>
          <ul className={styles.iconGrid}>
            {items.map(({ label, icon }) => {
              const Icon = ICONS[icon] ?? TbCode;
              return (
                <li key={label} className={styles.iconCard} title={label}>
                  <Icon aria-hidden="true" />
                  <span className={styles.iconLabel}>{label}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

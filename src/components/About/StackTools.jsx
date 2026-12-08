import { DiPython, DiReact } from 'react-icons/di';
import { FaAws } from 'react-icons/fa';
import {
  SiApachecouchdb,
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
  TbApi,
  TbBrandVscode,
  TbChecklist,
  TbCode,
  TbDatabase,
  TbSql,
  TbTerminal2,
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
};

/** "Tech Stack & Tools" — grouped, from src/data/profile.js. */
export default function StackTools() {
  return (
    <div className={styles.stackTiers}>
      {TECH_STACK.map(({ group, items }) => (
        <section key={group} className={styles.stackTier} aria-label={group}>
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

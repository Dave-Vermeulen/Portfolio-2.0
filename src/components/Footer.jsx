import { IDENTITY, profiles } from '../data/identity.js';
import ExternalLink from './ExternalLink.jsx';
import { PROFILE_ICONS } from './profileIcons.js';
import styles from './Footer.module.css';

const SOCIALS = profiles(['whatsapp', 'card', 'github', 'linkedin', 'x', 'instagram']);

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copyright}>Designed &amp; built by {IDENTITY.name}</p>
        <p className={styles.copyright}>© {year} DV</p>
        <ul className={styles.socials}>
          {SOCIALS.map(({ key, href, label }) => {
            const Icon = PROFILE_ICONS[key];
            return (
              <li key={key}>
                <ExternalLink href={href} aria-label={label} className={styles.socialLink}>
                  <Icon aria-hidden="true" />
                </ExternalLink>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

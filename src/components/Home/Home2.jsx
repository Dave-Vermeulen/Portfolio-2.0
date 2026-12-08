import { profiles } from '../../data/identity.js';
import { HOME_INTRO } from '../../data/profile.js';
import ExternalLink from '../ExternalLink.jsx';
import { PROFILE_ICONS } from '../profileIcons.js';
import RichText from '../RichText.jsx';
import Avatar from './Avatar.jsx';
import styles from './Home.module.css';

const SOCIALS = profiles(['whatsapp', 'linkedin', 'github', 'x', 'instagram']);

export default function Home2() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.aboutGrid}>
        <div className={styles.aboutText}>
          <h2 className={styles.aboutTitle}>
            ALLOW ME TO <span className={styles.accent}>INTRODUCE</span> MYSELF
          </h2>
          <div className={styles.aboutBody}>
            {HOME_INTRO.map((p) => (
              <p key={p.slice(0, 24)}>
                <RichText text={p} accentClass={styles.accent} />
              </p>
            ))}
          </div>
        </div>
        <div className={styles.avatar}>
          <Avatar />
        </div>
      </div>

      <div className={`${styles.findMe} reveal`}>
        <h2>FIND ME ON</h2>
        <p>
          Feel free to <span className={styles.accent}>connect</span> with me
        </p>
        <ul className={styles.socials}>
          {SOCIALS.map(({ key, href, label }) => {
            const Icon = PROFILE_ICONS[key];
            return (
              <li key={key}>
                <ExternalLink href={href} aria-label={label} className={styles.socialIcon}>
                  <Icon aria-hidden="true" />
                </ExternalLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

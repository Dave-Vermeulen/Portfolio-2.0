import { AiFillGithub, AiFillInstagram, AiOutlineTwitter } from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
import { HOME_INTRO } from '../../data/profile.js';
import RichText from '../RichText.jsx';
import Avatar from './Avatar.jsx';
import styles from './Home.module.css';

const SOCIALS = [
  { href: 'https://github.com/Dave-Vermeulen', label: 'GitHub', Icon: AiFillGithub },
  { href: 'https://x.com/davevermeul9', label: 'X (Twitter)', Icon: AiOutlineTwitter },
  {
    href: 'https://www.linkedin.com/in/dawud-vermeulen-99a94170/',
    label: 'LinkedIn',
    Icon: FaLinkedinIn,
  },
  { href: 'https://www.instagram.com/dave_his_slave/', label: 'Instagram', Icon: AiFillInstagram },
];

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

      <div className={styles.findMe}>
        <h2>FIND ME ON</h2>
        <p>
          Feel free to <span className={styles.accent}>connect</span> with me
        </p>
        <ul className={styles.socials}>
          {SOCIALS.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={styles.socialIcon}
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { ImPointRight } from 'react-icons/im';
import { ABOUT_INTRO, ACTIVITIES, QUOTE, WINS } from '../../data/profile.js';
import RichText from '../RichText.jsx';
import styles from './About.module.css';

export default function AboutCard() {
  return (
    <article className={styles.card}>
      <blockquote className={styles.quote}>
        {ABOUT_INTRO.map((p) => (
          <p key={p.slice(0, 24)}>
            <RichText text={p} accentClass={styles.accent} />
          </p>
        ))}

        <p className={styles.quoteText}>Recent wins:</p>
        <ul className={styles.activities}>
          {WINS.map((w) => (
            <li key={w}>
              <ImPointRight aria-hidden="true" /> {w}
            </li>
          ))}
        </ul>

        <p>Apart from code, some things I love:</p>
        <ul className={styles.activities}>
          {ACTIVITIES.map((a) => (
            <li key={a}>
              <ImPointRight aria-hidden="true" /> {a}
            </li>
          ))}
        </ul>

        <p className={styles.quoteText}>&quot;{QUOTE.text}&quot;</p>
        <footer className={styles.cite}>— {QUOTE.author}</footer>
      </blockquote>
    </article>
  );
}

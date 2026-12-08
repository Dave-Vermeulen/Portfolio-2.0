import { ImPointRight } from 'react-icons/im';
import { ABOUT_INTRO, ACTIVITIES, HOW_I_WORK, WINS } from '../../data/profile.js';
import RichText from '../RichText.jsx';
import RandomQuote from './RandomQuote.jsx';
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

        <p className={styles.quoteText}>How I work:</p>
        <ul className={styles.activities}>
          {HOW_I_WORK.map((w) => (
            <li key={w}>
              <ImPointRight aria-hidden="true" />{' '}
              <span>
                <RichText text={w} accentClass={styles.accent} />
              </span>
            </li>
          ))}
        </ul>

        <p className={styles.quoteText}>Selected highlights:</p>
        <ul className={styles.activities}>
          {WINS.map((w) => (
            <li key={w}>
              <ImPointRight aria-hidden="true" />{' '}
              <span>
                <RichText text={w} accentClass={styles.accent} />
              </span>
            </li>
          ))}
        </ul>

        <p>Outside of work:</p>
        <ul className={styles.activities}>
          {ACTIVITIES.map((a) => (
            <li key={a}>
              <ImPointRight aria-hidden="true" /> {a}
            </li>
          ))}
        </ul>
      </blockquote>
      <RandomQuote />
    </article>
  );
}

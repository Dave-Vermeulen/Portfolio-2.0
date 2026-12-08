import { useTypewriter } from '../../hooks/useTypewriter.js';
import { HERO_LINES } from '../../data/profile.js';
import styles from './Home.module.css';

export default function Type() {
  const text = useTypewriter(HERO_LINES);
  return (
    <span aria-live="polite" className={styles.typewriterLive}>
      {text}
      <span className={styles.typewriterCursor} aria-hidden="true">
        |
      </span>
    </span>
  );
}

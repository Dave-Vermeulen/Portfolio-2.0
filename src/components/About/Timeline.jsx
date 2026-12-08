import { TIMELINE } from '../../data/profile.js';
import styles from './About.module.css';

export default function Timeline() {
  return (
    <div className={styles.timelineWrap}>
      <h2 className={styles.heading}>
        Career <strong className={styles.accent}>Timeline</strong>
      </h2>
      <ol className={styles.timeline}>
        {TIMELINE.map((entry) => (
          <li key={entry.year + entry.title} className={styles.timelineItem}>
            <div className={styles.timelineDot} aria-hidden="true" />
            <div className={styles.timelineBody}>
              <div className={styles.timelineYear}>{entry.year}</div>
              <div className={styles.timelineTitle}>{entry.title}</div>
              <div className={styles.timelineOrg}>{entry.org}</div>
              <p className={styles.timelineDescription}>{entry.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

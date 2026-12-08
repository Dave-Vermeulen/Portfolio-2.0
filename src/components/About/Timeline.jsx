import { TIMELINE } from '../../data/profile.js';
import OrgText from '../OrgText.jsx';
import RichText from '../RichText.jsx';
import styles from './About.module.css';

export default function Timeline() {
  return (
    <div className={styles.timelineWrap}>
      <h2 className={styles.heading}>
        Experience &amp; <strong className={styles.accent}>Selected Work</strong>
      </h2>
      <ol className={styles.timeline}>
        {TIMELINE.map((entry) => (
          <li key={entry.title} className={`${styles.timelineItem} reveal`}>
            <div className={styles.timelineDot} aria-hidden="true" />
            <div className={styles.timelineBody}>
              {entry.year && <div className={styles.timelineYear}>{entry.year}</div>}
              <div className={styles.timelineTitle}>{entry.title}</div>
              <div className={styles.timelineOrg}>
                <OrgText text={entry.org} linkClass={styles.orgLink} />
              </div>
              {entry.description && (
                <p className={styles.timelineDescription}>{entry.description}</p>
              )}
              {entry.items && (
                <ul className={styles.timelineItems}>
                  {entry.items.map((item) => (
                    <li key={item}>
                      <RichText text={item} accentClass={styles.timelineStrong} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

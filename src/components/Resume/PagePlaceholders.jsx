import styles from './Resume.module.css';

/**
 * Same geometry as the live viewer: one A4 box per page, page 1 showing its
 * pre-rendered preview. Paints instantly (it's the LCP) and never shifts.
 * @param {{ resume: import('../../data/resumes.js').Resume, priority?: boolean }} props
 */
export default function PagePlaceholders({ resume, priority = false }) {
  return (
    <div className={styles.pages}>
      {Array.from({ length: resume.pages }, (_, i) => (
        <div key={i} className={styles.pageBox}>
          {i === 0 && (
            <img
              src={resume.preview}
              alt={`${resume.label} CV, page 1`}
              width="595"
              height="842"
              className={styles.previewImg}
              {...(priority ? { fetchpriority: 'high' } : {})}
            />
          )}
        </div>
      ))}
    </div>
  );
}

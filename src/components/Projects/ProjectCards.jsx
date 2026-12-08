import { BsGithub } from 'react-icons/bs';
import { CgWebsite } from 'react-icons/cg';
import { PROJECT_STATUS } from '../../data/projects.js';
import ExternalLink from '../ExternalLink.jsx';
import styles from './Projects.module.css';

/** @param {import('../../data/projects.js').Project} props */
export default function ProjectCards({
  status,
  img,
  title,
  role,
  description,
  outcome,
  note,
  tags = [],
  ghLink,
  demoLink,
}) {
  const live = status !== 'learning';
  return (
    <article className={`${styles.card} reveal`}>
      {img ? (
        <img
          src={img}
          alt={`${title} screenshot`}
          loading="lazy"
          width="640"
          height="400"
          className={styles.cardImg}
        />
      ) : (
        // Branded placeholder until a screenshot or demo exists.
        <div className={styles.cardPlaceholder} aria-hidden="true">
          <span>{title}</span>
        </div>
      )}
      <div className={styles.cardBody}>
        <p className={`${styles.status} ${styles[`status_${status}`]}`}>{PROJECT_STATUS[status]}</p>
        <h2 className={styles.cardTitle}>{title}</h2>
        {role && <p className={styles.role}>{role}</p>}
        {tags.length > 0 && (
          <ul className={styles.tags} aria-label="Tags">
            {tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
        <p className={styles.cardText}>{description}</p>
        {outcome && <p className={styles.outcome}>{outcome}</p>}
        {note && <p className={styles.note}>{note}</p>}
        {(ghLink || demoLink) && (
          <div className={styles.actions}>
            {ghLink && (
              <ExternalLink
                href={ghLink}
                className={styles.btn}
                aria-label={`GitHub: ${title} source code`}
              >
                <BsGithub aria-hidden="true" /> GitHub
              </ExternalLink>
            )}
            {demoLink && (
              <ExternalLink
                href={demoLink}
                className={`${styles.btn} ${styles.btnGhost}`}
                aria-label={`${live ? 'Live site' : 'Demo'}: ${title}`}
              >
                <CgWebsite aria-hidden="true" /> {live ? 'Live site' : 'Demo'}
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

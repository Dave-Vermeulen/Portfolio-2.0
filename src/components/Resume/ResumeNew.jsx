import { Link, useSearchParams } from 'react-router-dom';
import { HiOutlineCollection } from 'react-icons/hi';
import { IDENTITY, profiles } from '../../data/identity.js';
import { DEFAULT_LENS, RESUME_CERTIFICATIONS, RESUME_LENSES } from '../../data/resume.js';
import ExternalLink from '../ExternalLink.jsx';
import OrgText from '../OrgText.jsx';
import { PROFILE_ICONS } from '../profileIcons.js';
import CvRequestForm from './CvRequestForm.jsx';
import styles from './Resume.module.css';

const LINKS = profiles(['github', 'linkedin']);

/**
 * Web resume: one identity, three lenses (spec 2026-12-08-resume-page-design).
 * The lens lives in `?lens=` so a link can open a specific view. PDFs are
 * requested by email; Dawūd picks the version from the visitor's intent.
 */
export default function ResumeNew() {
  const [searchParams, setSearchParams] = useSearchParams();
  const lens =
    RESUME_LENSES.find((l) => l.slug === searchParams.get('lens')) ??
    RESUME_LENSES.find((l) => l.slug === DEFAULT_LENS);

  const selectLens = (slug) =>
    setSearchParams(slug === DEFAULT_LENS ? {} : { lens: slug }, { replace: true });

  return (
    <section className={styles.section} aria-labelledby="resume-heading">
      <div className={styles.container}>
        <header className={styles.intro}>
          <h1 id="resume-heading" className={styles.heading}>
            {IDENTITY.name}
          </h1>
          <p className={styles.headline}>{IDENTITY.headline}</p>
          <p className={styles.meta}>
            {IDENTITY.location} · {IDENTITY.availability}
          </p>
          <p className={styles.meta}>{IDENTITY.eligibility}</p>
          <ul className={styles.links} aria-label="Profiles and work">
            {LINKS.map(({ key, href, label }) => {
              const Icon = PROFILE_ICONS[key];
              return (
                <li key={key}>
                  <ExternalLink href={href} className={styles.link}>
                    <Icon aria-hidden="true" /> {label}
                  </ExternalLink>
                </li>
              );
            })}
            <li>
              <Link to="/project" className={styles.link}>
                <HiOutlineCollection aria-hidden="true" /> Projects
              </Link>
            </li>
            <li>
              <a href="#get-cv" className={styles.linkPrimary}>
                Get the PDF
              </a>
            </li>
          </ul>
        </header>

        <div className={styles.picker} role="group" aria-label="Choose a resume focus">
          {RESUME_LENSES.map((l) => (
            <button
              key={l.slug}
              type="button"
              className={styles.roleBtn}
              aria-pressed={l.slug === lens.slug}
              onClick={() => selectLens(l.slug)}
            >
              {l.label}
            </button>
          ))}
        </div>

        <article key={lens.slug} className={`${styles.cv} enter`} aria-labelledby="cv-title">
          <h2 id="cv-title" className={styles.cvTitle}>
            {lens.title}
          </h2>
          <p className={styles.summary}>{lens.summary}</p>

          <h3 className={styles.cvHeading}>Capabilities</h3>
          <dl className={styles.capabilities}>
            {lens.capabilities.map((c) => (
              <div key={c.group}>
                <dt>{c.group}</dt>
                <dd>{c.items}</dd>
              </div>
            ))}
          </dl>

          <h3 className={styles.cvHeading}>Experience</h3>
          <ol className={styles.roles}>
            {lens.experience.map((r) => (
              <li key={r.role} className={styles.roleItem}>
                <div className={styles.roleHead}>
                  <h4 className={styles.roleTitle}>{r.role}</h4>
                  <span className={styles.rolePeriod}>{r.period}</span>
                </div>
                <p className={styles.roleOrg}>
                  <OrgText text={r.org} linkClass={styles.orgLink} /> · {r.where}
                </p>
                <ul className={styles.bullets}>
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h3 className={styles.cvHeading}>Certifications &amp; Foundations</h3>
          <ul className={styles.bullets}>
            {RESUME_CERTIFICATIONS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <p className={styles.references}>References available on request.</p>
        </article>

        <aside id="get-cv" className={`${styles.getPdf} reveal`} aria-labelledby="get-pdf-heading">
          <h2 id="get-pdf-heading" className={styles.cvTitle}>
            Get my CV as a PDF
          </h2>
          <p className={styles.getPdfIntro}>
            Tell me what you&apos;re hiring for and I&apos;ll email you the version that fits,
            usually the same day.
          </p>
          <CvRequestForm lensLabel={lens.label} />
        </aside>
      </div>
    </section>
  );
}

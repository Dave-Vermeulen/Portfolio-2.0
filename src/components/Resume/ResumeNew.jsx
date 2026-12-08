import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AiOutlineDownload, AiOutlineMail } from 'react-icons/ai';
import { HiOutlineCalendar } from 'react-icons/hi';
import { CONTACT } from '../../data/contact.js';
import { RESUMES } from '../../data/resumes.js';
import PagePlaceholders from './PagePlaceholders.jsx';
import styles from './Resume.module.css';

// pdf.js is heavy (~110 kB gzip): its own chunk, loaded on first interaction.
const ResumeViewer = lazy(() => import('./ResumeViewer.jsx'));

/** @param {{ resume: import('../../data/resumes.js').Resume }} props */
function DownloadButton({ resume }) {
  return (
    <a
      href={resume.file}
      download={resume.filename}
      className={styles.downloadBtn}
      aria-label={`Download ${resume.label} CV as PDF`}
    >
      <AiOutlineDownload aria-hidden="true" /> Download CV
    </a>
  );
}

/** Shown while no public CV is published: the visitor can still get one. */
function RequestCv() {
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent('CV request')}`;
  return (
    <div className={styles.request}>
      <p className={styles.requestText}>
        My CV is being refreshed. Ask and I&apos;ll send you the latest version, usually the same
        day.
      </p>
      <div className={styles.actions}>
        <a href={mailto} className={styles.downloadBtn}>
          <AiOutlineMail aria-hidden="true" /> Email me for my CV
        </a>
        <Link to="/contact" className={styles.secondaryBtn}>
          <HiOutlineCalendar aria-hidden="true" /> Book a call
        </Link>
      </div>
    </div>
  );
}

export default function ResumeNew() {
  if (RESUMES.length === 0) {
    return (
      <section className={styles.section} aria-labelledby="resume-heading">
        <div className={styles.container}>
          <h1 id="resume-heading" className={styles.heading}>
            Resume
          </h1>
          <RequestCv />
        </div>
      </section>
    );
  }
  return <ResumeViewerPage />;
}

function ResumeViewerPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const resume = RESUMES.find((r) => r.slug === searchParams.get('role')) ?? RESUMES[0];

  const [viewerReady, setViewerReady] = useState(false);

  // Page 1 is already visible as a preview, so pdf.js waits for intent:
  // the first scroll, tap, click or key press (or the visitor reaching page 2).
  useEffect(() => {
    if (viewerReady) return undefined;
    const go = () => setViewerReady(true);
    // Scrolled before this listener existed (fast reader): load now.
    if (window.scrollY > 0) {
      go();
      return undefined;
    }
    const events = ['scroll', 'pointerdown', 'keydown', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, go));
  }, [viewerReady]);

  const selectRole = (slug) => setSearchParams({ role: slug }, { replace: true });

  return (
    <section className={styles.section} aria-labelledby="resume-heading">
      <div className={styles.container}>
        <h1 id="resume-heading" className={styles.heading}>
          Resume
        </h1>

        {RESUMES.length > 1 && (
          <div className={styles.picker} role="group" aria-label="Choose a resume version">
            {RESUMES.map((r) => (
              <button
                key={r.slug}
                type="button"
                className={styles.roleBtn}
                aria-pressed={r.slug === resume.slug}
                onClick={() => selectRole(r.slug)}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}

        <div className={styles.actions}>
          <DownloadButton resume={resume} />
        </div>

        <div className={styles.viewer}>
          {viewerReady ? (
            <Suspense fallback={<PagePlaceholders resume={resume} />}>
              <ResumeViewer key={resume.slug} resume={resume} />
            </Suspense>
          ) : (
            <PagePlaceholders resume={resume} priority />
          )}
        </div>

        <div className={styles.actions}>
          <DownloadButton resume={resume} />
        </div>
      </div>
    </section>
  );
}

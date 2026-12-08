import { lazy, Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AiOutlineDownload } from 'react-icons/ai';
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

export default function ResumeNew() {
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

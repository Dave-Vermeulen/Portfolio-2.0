import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import { AiOutlineDownload } from 'react-icons/ai';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { RESUMES } from '../../data/resumes.js';
import styles from './Resume.module.css';

// Self-hosted worker — copied into public/ by `npm run generate:worker`.
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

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

  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 1200 : window.innerWidth
  );
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Reset viewer state whenever the role changes.
  useEffect(() => {
    setNumPages(0);
    setError(false);
  }, [resume.slug]);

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
          {error ? (
            <p className={styles.error}>
              Resume preview is unavailable. Please use the download button above.
            </p>
          ) : (
            <Document
              key={resume.slug}
              file={resume.file}
              onLoadSuccess={({ numPages: n }) => setNumPages(n)}
              onLoadError={() => setError(true)}
              onSourceError={() => setError(true)}
              loading={<p className={styles.loading}>Loading resume…</p>}
            >
              {Array.from({ length: numPages }, (_, i) => (
                <Page
                  key={i + 1}
                  pageNumber={i + 1}
                  scale={width > 786 ? 1.4 : 0.6}
                  renderAnnotationLayer={false}
                  className={styles.page}
                />
              ))}
            </Document>
          )}
        </div>

        <div className={styles.actions}>
          <DownloadButton resume={resume} />
        </div>
      </div>
    </section>
  );
}

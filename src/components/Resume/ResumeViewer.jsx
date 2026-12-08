import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import PagePlaceholders from './PagePlaceholders.jsx';
import styles from './Resume.module.css';

// Self-hosted worker — copied into public/ by `npm run generate:worker`.
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

// Sharp on retina without rasterising 3× canvases on phones.
const DPR = Math.min(window.devicePixelRatio || 1, 2);

/** One A4 box; mounts its <Page> only when scrolled near (page 1: at once). */
function LazyPage({ pageNumber, width, eager, preview, label }) {
  const ref = useRef(null);
  const [show, setShow] = useState(eager);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (show) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && setShow(true),
      { rootMargin: '400px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);

  return (
    <div ref={ref} className={styles.pageBox}>
      {preview && !drawn && (
        <img
          src={preview}
          alt={`${label} CV, page 1`}
          width="595"
          height="842"
          className={styles.previewImg}
        />
      )}
      {show && width > 0 && (
        <Page
          pageNumber={pageNumber}
          width={width}
          devicePixelRatio={DPR}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          loading={null}
          onRenderSuccess={() => setDrawn(true)}
        />
      )}
    </div>
  );
}

/**
 * The react-pdf viewer, split into its own chunk so pdf.js never blocks first
 * paint of /resume. Page boxes come from `resume.pages`, so the layout is
 * final before the PDF arrives (no layout shift).
 * @param {{ resume: import('../../data/resumes.js').Resume }} props
 */
export default function ResumeViewer({ resume }) {
  const wrapRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  if (error) {
    return (
      <p className={styles.error}>
        Resume preview is unavailable. Please use the download button above.
      </p>
    );
  }

  return (
    <div ref={wrapRef}>
      <Document
        file={resume.file}
        className={styles.pages}
        loading={<PagePlaceholders resume={resume} />}
        onLoadError={() => setError(true)}
        onSourceError={() => setError(true)}
      >
        {Array.from({ length: resume.pages }, (_, i) => (
          <LazyPage
            key={i}
            pageNumber={i + 1}
            width={width}
            eager={i === 0}
            preview={i === 0 ? resume.preview : undefined}
            label={resume.label}
          />
        ))}
      </Document>
    </div>
  );
}

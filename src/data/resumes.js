import { RESUME_ROLES } from './resumeRoles.js';

// Vite resolves these to hashed asset URLs. Previews: `npm run generate:resume-previews`.
const pdfs = import.meta.glob('../Assets/resumes/*.pdf', { eager: true, import: 'default' });
const previews = import.meta.glob('../Assets/resumes/*-p1.webp', {
  eager: true,
  import: 'default',
});

/**
 * @typedef {Object} Resume
 * @property {string} slug      URL value for `/resume?role=<slug>`
 * @property {string} label     Button text in the role picker
 * @property {string} file      Bundled PDF asset URL
 * @property {string} filename  Suggested filename when downloading
 * @property {number} pages     Page count (reserves layout up front)
 * @property {string} preview   Page-1 webp shown while the PDF viewer loads
 */

/** @type {Resume[]} First entry is the default role. */
export const RESUMES = RESUME_ROLES.map((role) => ({
  ...role,
  file: pdfs[`../Assets/resumes/${role.slug}.pdf`],
  preview: previews[`../Assets/resumes/${role.slug}-p1.webp`],
}));

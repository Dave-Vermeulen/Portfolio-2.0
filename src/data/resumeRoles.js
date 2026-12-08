/**
 * Plain role data (no asset imports, so Node tests can read it).
 * Assets are attached in resumes.js. First entry is the default role.
 * `pages` must match the PDF: it reserves the layout up front (test-checked).
 * @type {{ slug: string, label: string, filename: string, pages: number }[]}
 */
export const RESUME_ROLES = [
  // Empty on purpose (2026-12-08): the previous PDFs listed referees' private
  // contact details. Add the public Technical Program Manager CV here once
  // re-exported with "References available on request". Until then /resume
  // shows a "request my CV" panel. Run `npm run generate:resume-previews`.
];

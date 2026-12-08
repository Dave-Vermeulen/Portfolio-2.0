/**
 * Plain role data (no asset imports, so Node tests can read it).
 * Assets are attached in resumes.js. First entry is the default role.
 * `pages` must match the PDF: it reserves the layout up front (test-checked).
 * @type {{ slug: string, label: string, filename: string, pages: number }[]}
 */
export const RESUME_ROLES = [
  {
    slug: 'full-stack-product-engineer',
    label: 'Full-Stack Product Engineer',
    filename: 'Dawud Vermeulen - Full-Stack Product Engineer.pdf',
    pages: 3,
  },
  {
    slug: 'solutions-architect',
    label: 'Solutions Architect',
    filename: 'Dawud Vermeulen - Solutions Architect.pdf',
    pages: 3,
  },
  {
    slug: 'technical-product-owner',
    label: 'Technical Product Owner',
    filename: 'Dawud Vermeulen - Technical Product Owner.pdf',
    pages: 3,
  },
  {
    slug: 'qa-engineer',
    label: 'QA Engineer',
    filename: 'Dawud Vermeulen - QA Engineer.pdf',
    pages: 2,
  },
];

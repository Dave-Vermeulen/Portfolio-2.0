import fullStack from '../Assets/resumes/full-stack-product-engineer.pdf';
import solutionsArchitect from '../Assets/resumes/solutions-architect.pdf';
import productOwner from '../Assets/resumes/technical-product-owner.pdf';
import qaEngineer from '../Assets/resumes/qa-engineer.pdf';
// Page-1 previews: regenerate with `npm run generate:resume-previews` when a PDF changes.
import fullStackPreview from '../Assets/resumes/full-stack-product-engineer-p1.webp';
import solutionsArchitectPreview from '../Assets/resumes/solutions-architect-p1.webp';
import productOwnerPreview from '../Assets/resumes/technical-product-owner-p1.webp';
import qaEngineerPreview from '../Assets/resumes/qa-engineer-p1.webp';

/**
 * @typedef {Object} Resume
 * @property {string} slug      URL value for `/resume?role=<slug>`
 * @property {string} label     Button text in the role picker
 * @property {string} file      Bundled PDF asset URL
 * @property {string} filename  Suggested filename when downloading
 * @property {number} pages     Page count (reserves layout up front; test-checked)
 * @property {string} preview   Page-1 webp shown while the PDF viewer loads
 */

/** @type {Resume[]} First entry is the default role. */
export const RESUMES = [
  {
    slug: 'full-stack-product-engineer',
    label: 'Full-Stack Product Engineer',
    file: fullStack,
    preview: fullStackPreview,
    pages: 3,
    filename: 'Dawud Vermeulen - Full-Stack Product Engineer.pdf',
  },
  {
    slug: 'solutions-architect',
    label: 'Solutions Architect',
    file: solutionsArchitect,
    preview: solutionsArchitectPreview,
    pages: 3,
    filename: 'Dawud Vermeulen - Solutions Architect.pdf',
  },
  {
    slug: 'technical-product-owner',
    label: 'Technical Product Owner',
    file: productOwner,
    preview: productOwnerPreview,
    pages: 3,
    filename: 'Dawud Vermeulen - Technical Product Owner.pdf',
  },
  {
    slug: 'qa-engineer',
    label: 'QA Engineer',
    file: qaEngineer,
    preview: qaEngineerPreview,
    pages: 2,
    filename: 'Dawud Vermeulen - QA Engineer.pdf',
  },
];

import fullStack from '../Assets/resumes/full-stack-product-engineer.pdf';
import solutionsArchitect from '../Assets/resumes/solutions-architect.pdf';
import productOwner from '../Assets/resumes/technical-product-owner.pdf';
import qaEngineer from '../Assets/resumes/qa-engineer.pdf';

/**
 * @typedef {Object} Resume
 * @property {string} slug      URL value for `/resume?role=<slug>`
 * @property {string} label     Button text in the role picker
 * @property {string} file      Bundled PDF asset URL
 * @property {string} filename  Suggested filename when downloading
 */

/** @type {Resume[]} First entry is the default role. */
export const RESUMES = [
  {
    slug: 'full-stack-product-engineer',
    label: 'Full-Stack Product Engineer',
    file: fullStack,
    filename: 'Dawud Vermeulen - Full-Stack Product Engineer.pdf',
  },
  {
    slug: 'solutions-architect',
    label: 'Solutions Architect',
    file: solutionsArchitect,
    filename: 'Dawud Vermeulen - Solutions Architect.pdf',
  },
  {
    slug: 'technical-product-owner',
    label: 'Technical Product Owner',
    file: productOwner,
    filename: 'Dawud Vermeulen - Technical Product Owner.pdf',
  },
  {
    slug: 'qa-engineer',
    label: 'QA Engineer',
    file: qaEngineer,
    filename: 'Dawud Vermeulen - QA Engineer.pdf',
  },
];

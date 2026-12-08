import { ORG_LINKS } from '../data/experience.js';
import ExternalLink from './ExternalLink.jsx';

const NAMES = Object.keys(ORG_LINKS);
const SPLIT = new RegExp(
  `(${NAMES.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`
);

/**
 * Text that mentions an organisation, with each known org (ORG_LINKS in
 * data/experience.js) linked to its site.
 * @param {{ text: string, linkClass?: string }} props
 */
export default function OrgText({ text, linkClass }) {
  return text.split(SPLIT).map((part, i) =>
    ORG_LINKS[part] ? (
      <ExternalLink key={i} href={ORG_LINKS[part]} className={linkClass}>
        {part}
      </ExternalLink>
    ) : (
      part
    )
  );
}

import { Link } from 'react-router-dom';

/** `**bold accent**` or `[label](/internal-path)`; only same-site paths link. */
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g;
const LINK = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/;

/**
 * Renders copy from data files without embedding JSX there. External URLs
 * are deliberately unsupported (data text can never become an off-site link).
 * @param {{ text: string, accentClass: string }} props
 */
export default function RichText({ text, accentClass }) {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return (
        <b key={i} className={accentClass}>
          {part.slice(2, -2)}
        </b>
      );
    const link = LINK.exec(part);
    if (link)
      return (
        <Link key={i} to={link[2]} className={`${accentClass} inline-link`}>
          {link[1]}
        </Link>
      );
    return part;
  });
}

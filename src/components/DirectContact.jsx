import { FaWhatsapp } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import ExternalLink from './ExternalLink.jsx';

/**
 * Email + WhatsApp buttons carrying a prefilled message (lib/directLinks.js).
 * @param {{ links: { mailto: string, whatsapp: string }, emailLabel?: string,
 *   whatsappLabel?: string, className?: string, primaryClass: string, secondaryClass: string }} props
 */
export default function DirectContact({
  links,
  emailLabel = 'Email me',
  whatsappLabel = 'WhatsApp',
  className,
  primaryClass,
  secondaryClass,
}) {
  return (
    <div className={className}>
      <a className={primaryClass} href={links.mailto}>
        <HiOutlineMail aria-hidden="true" /> {emailLabel}
      </a>
      <ExternalLink className={secondaryClass} href={links.whatsapp}>
        <FaWhatsapp aria-hidden="true" /> {whatsappLabel}
      </ExternalLink>
    </div>
  );
}

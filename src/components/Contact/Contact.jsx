import { AiOutlineMail, AiOutlinePhone } from 'react-icons/ai';
import { FaWhatsapp } from 'react-icons/fa';
import {
  CONTACT,
  IDENTITY,
  mailtoLink,
  profile,
  profiles,
  telLink,
  whatsappLink,
} from '../../data/identity.js';
import { CONTACT_INTRO } from '../../data/profile.js';
import ExternalLink from '../ExternalLink.jsx';
import { PROFILE_ICONS } from '../profileIcons.js';
import RichText from '../RichText.jsx';
import Booking from './Booking/Booking.jsx';
import styles from './Contact.module.css';

const CHANNELS = [
  {
    href: mailtoLink({ subject: `Hello ${IDENTITY.name.split(' ')[0]}` }),
    label: 'Email',
    value: CONTACT.email,
    Icon: AiOutlineMail,
    primary: true,
  },
  {
    href: whatsappLink(),
    label: 'WhatsApp',
    value: CONTACT.phoneDisplay,
    Icon: FaWhatsapp,
    primary: true,
  },
  { href: telLink, label: 'Phone', value: CONTACT.phoneDisplay, Icon: AiOutlinePhone },
  ...profiles(['linkedin', 'github', 'card', 'x', 'instagram', 'orcid']).map((p) => ({
    href: p.href,
    label: p.label,
    value: p.handle,
    Icon: PROFILE_ICONS[p.key],
  })),
];

const card = profile('card');

export default function Contact() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={styles.heading}>
          Let&apos;s <span className={styles.accent}>talk</span>
        </h1>
        <p className={styles.intro}>
          <RichText text={CONTACT_INTRO} accentClass={styles.accent} /> Every other link lives at{' '}
          <ExternalLink href={card.href} className={styles.accent}>
            {card.handle}
          </ExternalLink>
          .
        </p>

        <div className={styles.channels}>
          {CHANNELS.map(({ href, label, value, Icon, primary }) => (
            <ExternalLink
              key={label}
              href={href}
              className={`${styles.channel} ${primary ? styles.channelPrimary : ''} reveal`}
            >
              <Icon className={styles.channelIcon} aria-hidden="true" />
              <div>
                <div className={styles.channelLabel}>{label}</div>
                <div className={styles.channelValue}>{value}</div>
              </div>
            </ExternalLink>
          ))}
        </div>

        <Booking />

        <p className={styles.availability}>
          📍 {IDENTITY.location} &nbsp;•&nbsp; 💼 {IDENTITY.availability} &nbsp;•&nbsp; 🌍{' '}
          {IDENTITY.languages.join(', ')}
        </p>
        <p className={styles.availability}>References available on request.</p>
      </div>
    </section>
  );
}

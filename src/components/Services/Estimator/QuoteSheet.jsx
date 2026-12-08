import { FaWhatsapp } from 'react-icons/fa';
import {
  HiOutlineCalendar,
  HiOutlineMail,
  HiOutlinePencil,
  HiOutlinePrinter,
} from 'react-icons/hi';
import { getItem } from '../../../data/catalog.js';
import { PRICING_STATUS, QUOTE_VALID_DAYS } from '../../../data/pricing.js';
import { CAL_LINKS } from '../../Contact/Booking/constants.js';
import { formatZar } from '../../../lib/estimator/format.js';
import { CONTACT } from '../../../data/contact.js';
import {
  calNotes,
  fallbackLinks,
  formatDate,
  quoteText,
  validUntil,
} from '../../../lib/estimator/quote.js';
import styles from './Estimator.module.css';

/**
 * The finished estimate. Doubles as the print / "Save as PDF" sheet: the
 * print stylesheet hides everything on the page except `.sheet`
 * (go2tech's PrintButton + @media print approach).
 *
 * @param {{
 *   quote: { ref: string, date: Date },
 *   scope: import('../../../lib/estimator/scope.js').Scope,
 *   estimate: import('../../../lib/estimator/engine.js').Estimate,
 *   contact: import('../../../lib/estimator/contact.js').ContactDraft,
 *   sendFailed?: boolean,
 *   onEdit: () => void,
 * }} props
 */
export default function QuoteSheet({
  quote,
  scope,
  estimate,
  contact,
  sendFailed = false,
  onEdit,
}) {
  const { lineItems, totals, vat, needsCall, escalationReasons } = estimate;
  const setup = lineItems.filter((l) => l.kind === 'setup');
  const monthly = lineItems.filter((l) => l.kind === 'monthly');
  const calUrl = `https://cal.com/${CAL_LINKS.coffee}?notes=${encodeURIComponent(
    calNotes(quote.ref, totals)
  )}&name=${encodeURIComponent(contact.name.trim())}&email=${encodeURIComponent(contact.email.trim())}`;

  const fallback = sendFailed
    ? fallbackLinks({
        ref: quote.ref,
        text: quoteText({ ref: quote.ref, scope, estimate }),
        name: contact.name.trim(),
        email: CONTACT.email,
        whatsapp: CONTACT.whatsapp,
      })
    : null;

  const table = (title, rows, suffix) =>
    rows.length > 0 && (
      <table className={styles.table}>
        <caption className={styles.caption}>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col" className={styles.num}>
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((l) => (
            <tr key={l.id} className={l.totalZar < 0 ? styles.discountRow : undefined}>
              <td>
                {l.label}
                {l.unit === 'hour' && (
                  <span className={styles.lineMeta}>
                    {' '}
                    · {l.quantity} h × {formatZar(l.unitZar)}
                  </span>
                )}
              </td>
              <td className={styles.num}>
                {formatZar(l.totalZar)}
                {suffix}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );

  return (
    <div className={styles.sheet}>
      {fallback && (
        <div role="alert" className={`${styles.sendFailed} ${styles.noPrint}`}>
          <p>
            <strong>Your estimate is below, but it didn’t reach me automatically.</strong> Please
            send it with one tap so I can follow up:
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={fallback.mailto}>
              <HiOutlineMail aria-hidden="true" /> Email it to me
            </a>
            <a
              className={styles.secondary}
              href={fallback.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> Send on WhatsApp
            </a>
          </div>
        </div>
      )}
      <div className={styles.sheetHead}>
        <div>
          <p className={styles.sheetBrand}>Dawūd Vermeulen</p>
          <p className={styles.sheetMuted}>Full-stack engineering · Cape Town, South Africa</p>
        </div>
        <dl className={styles.meta}>
          <div>
            <dt>Quote</dt>
            <dd className={styles.mono}>{quote.ref}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{formatDate(quote.date)}</dd>
          </div>
          <div>
            <dt>Valid until</dt>
            <dd>{formatDate(validUntil(quote.date))}</dd>
          </div>
        </dl>
      </div>

      <p className={styles.preparedFor}>
        Prepared for <strong>{contact.name.trim()}</strong>
        {contact.company.trim() && <> · {contact.company.trim()}</>}
      </p>

      {scope.problem && (
        <section className={styles.problemBox}>
          <h3 className={styles.smallHeading}>Your problem</h3>
          <p>{scope.problem}</p>
        </section>
      )}

      <p className={styles.sheetMuted}>{scope.selected.map((s) => getItem(s)?.name).join(' · ')}</p>

      {table('Once-off setup', setup, '')}
      {table('Monthly', monthly, '/mo')}

      <dl className={styles.totals}>
        <div>
          <dt>Setup total</dt>
          <dd className={styles.mono}>{formatZar(totals.setupZar)}</dd>
        </div>
        <div>
          <dt>Monthly total</dt>
          <dd className={styles.mono}>{formatZar(totals.monthlyZar)}/mo</dd>
        </div>
        <div>
          <dt>VAT</dt>
          <dd>
            {vat.registered
              ? `${vat.rate * 100}%: ${formatZar(vat.setupZar)} setup, ${formatZar(vat.monthlyZar)}/mo`
              : 'Not charged'}
          </dd>
        </div>
      </dl>

      {needsCall && (
        <div className={styles.callout} role="note">
          <h3 className={styles.smallHeading}>Let&apos;s talk first</h3>
          <ul>
            {escalationReasons.map((r) => (
              <li key={r.code}>{r.message}</li>
            ))}
          </ul>
        </div>
      )}

      <p className={styles.disclaimer}>
        {PRICING_STATUS === 'placeholder'
          ? 'Indicative estimate, not a binding quote. '
          : 'Estimate, not a binding quote. '}
        Prices in South African rand (ZAR). Final scope and price are confirmed in writing after a
        call. Valid for {QUOTE_VALID_DAYS} days.
      </p>

      <div className={`${styles.actions} ${styles.noPrint}`}>
        <button type="button" className={styles.primary} onClick={() => window.print()}>
          <HiOutlinePrinter aria-hidden="true" /> Print / save as PDF
        </button>
        <a className={styles.secondary} href={calUrl} target="_blank" rel="noopener noreferrer">
          <HiOutlineCalendar aria-hidden="true" /> Book a call about this quote
        </a>
        <button type="button" className={styles.ghost} onClick={onEdit}>
          <HiOutlinePencil aria-hidden="true" /> Edit estimate
        </button>
      </div>
    </div>
  );
}

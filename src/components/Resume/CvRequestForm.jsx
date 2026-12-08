import { useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { CONTACT } from '../../data/contact.js';
import { CV_REQUEST_INTENTS } from '../../data/resume.js';
import {
  EMPTY_CV_REQUEST,
  MESSAGE_MAX,
  cvRequestMailto,
  cvRequestPayload,
  isBot,
  validateCvRequest,
} from '../../lib/cvRequest.js';
import { FORMSPREE_ENDPOINT } from '../Contact/Booking/constants.js';
import styles from './Resume.module.css';

const isPlaceholderEndpoint = !FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes('REPLACE_ME');

/**
 * "Get my CV" request. Errors are derived from current values so a stale
 * message can never shift the button mid-tap. On a failed send the visitor
 * gets a prefilled email instead, so the request is never lost.
 * @param {{ lensLabel: string }} props
 */
export default function CvRequestForm({ lensLabel }) {
  const [values, setValues] = useState(EMPTY_CV_REQUEST);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const refs = useRef({});
  const errors = validateCvRequest(values);
  const err = (name) => (touched[name] ? errors[name] : undefined);
  const set = (patch) => setValues((v) => ({ ...v, ...patch }));
  const blur = (name) => setTouched((t) => ({ ...t, [name]: true }));
  const fieldProps = (name) => ({
    id: `cv-${name}`,
    ref: (el) => {
      refs.current[name] = el;
    },
    onBlur: () => blur(name),
    'aria-invalid': Boolean(err(name)),
    'aria-describedby': err(name) ? `cv-${name}-err` : undefined,
  });
  const errorText = (name) =>
    err(name) && (
      <span id={`cv-${name}-err`} className={styles.fieldError}>
        {err(name)}
      </span>
    );

  const submit = async (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      company: true,
      intent: true,
      message: true,
      consent: true,
    });
    const first = Object.keys(errors)[0];
    if (first) {
      refs.current[first]?.focus?.();
      return;
    }
    if (isBot(values)) return setStatus('sent'); // pretend success, send nothing
    if (isPlaceholderEndpoint) {
      if (import.meta.env.DEV) {
        console.info('[CvRequest] No Formspree endpoint in dev: skipping the POST.');
        return setStatus('sent');
      }
      return setStatus('failed');
    }
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(cvRequestPayload(values, lensLabel)),
      });
      setStatus(res.ok ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <p role="status" className={styles.sent}>
        Thanks, {values.name.trim().split(' ')[0]}! I&apos;ll email my CV to{' '}
        <strong>{values.email.trim()}</strong>, usually the same day.
      </p>
    );
  }

  return (
    <form className={styles.form} noValidate onSubmit={submit} aria-busy={status === 'sending'}>
      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="cv-name" className={styles.label}>
            Your name
          </label>
          <input
            {...fieldProps('name')}
            className={styles.input}
            autoComplete="name"
            value={values.name}
            onChange={(e) => set({ name: e.target.value })}
          />
          {errorText('name')}
        </div>

        <div className={styles.field}>
          <label htmlFor="cv-email" className={styles.label}>
            Email
          </label>
          <input
            {...fieldProps('email')}
            className={styles.input}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set({ email: e.target.value })}
          />
          {errorText('email')}
        </div>

        <div className={styles.field}>
          <label htmlFor="cv-company" className={styles.label}>
            Company <span className={styles.optional}>(optional)</span>
          </label>
          <input
            {...fieldProps('company')}
            className={styles.input}
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set({ company: e.target.value })}
          />
          {errorText('company')}
        </div>

        <div className={styles.field}>
          <label htmlFor="cv-intent" className={styles.label}>
            What are you hiring for?
          </label>
          <select
            {...fieldProps('intent')}
            className={styles.input}
            value={values.intent}
            onChange={(e) => set({ intent: e.target.value })}
          >
            <option value="">Choose one…</option>
            {CV_REQUEST_INTENTS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          {errorText('intent')}
        </div>

        <div className={`${styles.field} ${styles.full}`}>
          <label htmlFor="cv-message" className={styles.label}>
            Anything I should know? <span className={styles.optional}>(optional)</span>
          </label>
          <textarea
            {...fieldProps('message')}
            className={styles.input}
            rows={3}
            maxLength={MESSAGE_MAX + 50}
            placeholder="e.g. the role, team or project"
            value={values.message}
            onChange={(e) => set({ message: e.target.value })}
          />
          {errorText('message')}
        </div>

        <div className={`${styles.field} ${styles.full}`}>
          <label className={styles.consent}>
            <input
              type="checkbox"
              ref={(el) => {
                refs.current.consent = el;
              }}
              checked={values.consent}
              onChange={(e) => set({ consent: e.target.checked })}
              onBlur={() => blur('consent')}
              aria-invalid={Boolean(err('consent'))}
              aria-describedby={err('consent') ? 'cv-consent-err' : undefined}
            />
            <span>
              I agree that Dawūd may use these details to send me his CV and follow up (POPIA). No
              spam, never shared.
            </span>
          </label>
          {errorText('consent')}
        </div>

        {/* Honeypot: humans never see or fill it. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          className={styles.honeypot}
          value={values.website}
          onChange={(e) => set({ website: e.target.value })}
        />
      </div>

      {status === 'failed' && (
        <div role="alert" className={styles.sendFailed}>
          <p>My form didn’t send. Please reach me directly and I’ll send it right away:</p>
          <div className={styles.actions}>
            <a className={styles.downloadBtn} href={cvRequestMailto(values, CONTACT.email)}>
              <HiOutlineMail aria-hidden="true" /> Email me
            </a>
            <a
              className={styles.secondaryBtn}
              href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
                `Hi Dawūd, please send me your CV (${values.intent || 'general'}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
      )}

      <button type="submit" className={styles.downloadBtn} disabled={status === 'sending'}>
        <HiOutlineMail aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Email me the CV'}
      </button>
    </form>
  );
}

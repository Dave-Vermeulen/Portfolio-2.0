import { useRef, useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import flags from 'react-phone-number-input/flags';
import 'react-phone-number-input/style.css';
import { validateContact } from '../../../lib/estimator/contact.js';
import styles from './Estimator.module.css';

const TEXT_FIELDS = [
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Email', required: true, type: 'email', autoComplete: 'email' },
  { name: 'company', label: 'Company or organisation', autoComplete: 'organization' },
  {
    name: 'budget',
    label: 'Budget in rands',
    inputMode: 'numeric',
    hint: 'Optional. Whole rands, e.g. 50 000',
  },
];

/**
 * "Your details" step. Rules ported from go2tech's contactDetailsSchema; the
 * phone field reuses the booking form's react-phone-number-input setup
 * (⚠️ `inputRef`, never `ref` in numberInputProps — see CLAUDE.md).
 *
 * @param {{
 *   values: import('../../../lib/estimator/contact.js').ContactDraft,
 *   onChange: (patch: object) => void,
 *   onSubmit: () => void,
 *   onBack: () => void,
 *   submitting: boolean,
 *   submitError: string | null,
 * }} props
 */
export default function DetailsForm({
  values,
  onChange,
  onSubmit,
  onBack,
  submitting,
  submitError,
}) {
  // Errors are derived from the current values (never stale): a stale message
  // vanishing on blur used to shift the submit button out from under the tap.
  const errors = validateContact(values);
  const [touched, setTouched] = useState({});
  const refs = useRef({});

  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = errors;
    setTouched({
      name: true,
      email: true,
      phone: true,
      company: true,
      budget: true,
      consent: true,
    });
    const first = Object.keys(next)[0];
    if (first) {
      refs.current[first]?.focus?.();
      return;
    }
    onSubmit();
  };

  const err = (name) => (touched[name] ? errors[name] : undefined);
  const describedBy = (name, hint) =>
    [hint ? `est-${name}-hint` : null, err(name) ? `est-${name}-err` : null]
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <form className={styles.form} noValidate onSubmit={submit} aria-busy={submitting}>
      <div className={styles.formGrid}>
        {TEXT_FIELDS.map((f) => (
          <div key={f.name} className={styles.field}>
            <label htmlFor={`est-${f.name}`} className={styles.label}>
              {f.label}{' '}
              {f.required ? (
                <span aria-hidden="true">*</span>
              ) : (
                <span className={styles.optional}>(optional)</span>
              )}
            </label>
            <input
              id={`est-${f.name}`}
              ref={(el) => {
                refs.current[f.name] = el;
              }}
              className={styles.input}
              type={f.type ?? 'text'}
              inputMode={f.inputMode}
              autoComplete={f.autoComplete}
              value={values[f.name]}
              onChange={(e) => onChange({ [f.name]: e.target.value })}
              onBlur={() => blur(f.name)}
              aria-required={f.required ? 'true' : undefined}
              aria-invalid={Boolean(err(f.name))}
              aria-describedby={describedBy(f.name, f.hint)}
            />
            {f.hint && (
              <span id={`est-${f.name}-hint`} className={styles.hint}>
                {f.hint}
              </span>
            )}
            {err(f.name) && (
              <span id={`est-${f.name}-err`} className={styles.error}>
                {err(f.name)}
              </span>
            )}
          </div>
        ))}

        <div className={styles.field}>
          <label htmlFor="est-phone" className={styles.label}>
            Phone <span className={styles.optional}>(optional)</span>
          </label>
          <PhoneInput
            international
            defaultCountry="ZA"
            flags={flags}
            value={values.phone || undefined}
            onChange={(phone) => onChange({ phone: phone ?? '' })}
            onBlur={() => blur('phone')}
            className={`${styles.phone} ${err('phone') ? styles.phoneInvalid : ''}`}
            inputRef={(el) => {
              refs.current.phone = el;
            }}
            numberInputProps={{
              id: 'est-phone',
              'aria-invalid': Boolean(err('phone')),
              'aria-describedby': err('phone') ? 'est-phone-err' : undefined,
              autoComplete: 'tel',
            }}
          />
          {err('phone') && (
            <span id="est-phone-err" className={styles.error}>
              {err('phone')}
            </span>
          )}
        </div>

        <div className={`${styles.field} ${styles.full}`}>
          <label className={styles.consent}>
            <input
              type="checkbox"
              ref={(el) => {
                refs.current.consent = el;
              }}
              checked={values.consent}
              onChange={(e) => onChange({ consent: e.target.checked })}
              onBlur={() => blur('consent')}
              aria-invalid={Boolean(err('consent'))}
              aria-describedby={err('consent') ? 'est-consent-err' : undefined}
            />
            <span>
              I agree that Dawūd may use these details to prepare my quote and contact me about it
              (POPIA). No spam, never shared.
            </span>
          </label>
          {err('consent') && (
            <span id="est-consent-err" className={styles.error}>
              {err('consent')}
            </span>
          )}
        </div>

        {/* Honeypot (go2tech + booking form pattern): humans never see or fill it. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          className={styles.honeypot}
          value={values.website}
          onChange={(e) => onChange({ website: e.target.value })}
        />
      </div>

      {submitError && (
        <p role="alert" className={styles.submitError}>
          {submitError}
        </p>
      )}

      <div className={styles.nav}>
        <button type="button" className={styles.secondary} onClick={onBack}>
          ← Back
        </button>
        <button type="submit" className={styles.primary} disabled={submitting}>
          {submitting ? 'Sending…' : 'See my estimate →'}
        </button>
      </div>
    </form>
  );
}

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { PRODUCTS, SERVICES, getItem } from '../../../data/catalog.js';
import { BASE_RATE, NEW_CLIENT_RATE, PRICING_STATUS, RATES } from '../../../data/pricing.js';
import { FORMSPREE_ENDPOINT } from '../../Contact/Booking/constants.js';
import { BUSINESS_TYPES, PROBLEM_MAX } from '../../../lib/estimator/constants.js';
import { EMPTY_CONTACT, isBot, parseBudget } from '../../../lib/estimator/contact.js';
import { calculateEstimate } from '../../../lib/estimator/engine.js';
import { formatZar } from '../../../lib/estimator/format.js';
import { makeQuoteRef, quoteText } from '../../../lib/estimator/quote.js';
import { normalizeScope } from '../../../lib/estimator/scope.js';
import DetailsForm from './DetailsForm.jsx';
import ItemOptions from './ItemOptions.jsx';
import QuoteSheet from './QuoteSheet.jsx';
import styles from './Estimator.module.css';

const STEPS = [
  {
    title: 'Your problem',
    intro: 'In your own words: what is slowing you down or what do you want to build?',
  },
  {
    title: 'Pick what fits',
    intro: 'Choose any products or services. You can pick more than one.',
  },
  { title: 'Size it', intro: 'Set each item up. The estimate updates as you go.' },
  { title: 'Your details', intro: 'So I can send your quote and follow up. No spam, ever.' },
  { title: 'Your estimate', intro: 'Print it, save it as a PDF, or book a call about it.' },
];
const PROBLEM_MIN = 10;
const isPlaceholderEndpoint = !FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes('REPLACE_ME');

/**
 * The ZAR estimator: problem → pick → size → details → estimate.
 * Flow and rules adapted from go2tech-website's `QuoteWizard`; the lead is
 * posted to Formspree like the booking form (no backend in this repo).
 *
 * @param {{ selected: string[], onToggle: (slug: string) => void }} props
 */
export default function Estimator({ selected, onToggle }) {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [newClient, setNewClient] = useState(false);
  const [rawOptions, setRawOptions] = useState({});
  const [contact, setContact] = useState(EMPTY_CONTACT);
  const [stepError, setStepError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  // True when the lead couldn't be sent automatically (quote still shown).
  const [sendFailed, setSendFailed] = useState(false);
  const [quote, setQuote] = useState(null);
  const headingRef = useRef(null);
  const shownStep = useRef(0);
  const uid = useId();

  const scope = useMemo(
    () => normalizeScope({ selected, problem, businessType, newClient, options: rawOptions }),
    [selected, problem, businessType, newClient, rawOptions]
  );
  const estimate = useMemo(() => calculateEstimate(scope), [scope]);

  // Move focus to the new step's heading (go2tech FocusHeading pattern).
  // Compare with the last step rather than a "first render" flag, which
  // StrictMode's double effect run would defeat (and jump the page on load).
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  const go = (next) => {
    setStepError(null);
    setStep(next);
  };

  const next = () => {
    if (step === 0 && problem.trim().length < PROBLEM_MIN) {
      setStepError(`Please describe your problem in at least ${PROBLEM_MIN} characters.`);
      return;
    }
    if (step === 1 && scope.selected.length === 0) {
      setStepError('Pick at least one product or service.');
      return;
    }
    go(step + 1);
  };

  const patchOptions = (slug, patch) =>
    setRawOptions((prev) => ({ ...prev, [slug]: { ...scope.options[slug], ...patch } }));

  const submit = async () => {
    const ref = makeQuoteRef(new Date());
    const finish = () => {
      setQuote({ ref, date: new Date() });
      go(4);
    };
    // Honeypot: pretend success, send nothing (go2tech submit-quote rule).
    if (isBot(contact)) return finish();

    if (isPlaceholderEndpoint) {
      if (import.meta.env.DEV) {
        console.info('[Estimator] No Formspree endpoint in dev: skipping the POST.');
        return finish();
      }
      // Never lose the lead: show the quote and let them send it themselves.
      setSendFailed(true);
      return finish();
    }

    setSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Portfolio quote ${ref} — ${contact.name.trim()}`,
          source: 'services-estimator',
          name: contact.name.trim(),
          email: contact.email.trim(),
          phone: contact.phone || '',
          company: contact.company.trim(),
          budget: parseBudget(contact.budget) ?? '',
          businessType: scope.businessType,
          problem: scope.problem,
          quote: quoteText({ ref, scope, estimate }),
          consent: 'popia-v1',
          _gotcha: '',
        }),
      });
      if (!response.ok) throw new Error(`Sending failed (${response.status}).`);
      setSendFailed(false);
      finish();
    } catch {
      // Network or Formspree failure: still show the quote, with send-it-yourself links.
      setSendFailed(true);
      finish();
    } finally {
      setSubmitting(false);
    }
  };

  const current = STEPS[step];
  const headingId = `${uid}-h`;
  const errorId = `${uid}-err`;

  return (
    <section id="estimator" className={styles.estimator} aria-labelledby={headingId}>
      <div className={`${styles.top} ${styles.noPrint}`}>
        <p className={styles.eyebrow}>
          Estimator · step {step + 1} of {STEPS.length}
        </p>
        <ol className={styles.progress} aria-hidden="true">
          {STEPS.map((s, i) => (
            <li key={s.title} className={i <= step ? styles.progressOn : undefined} />
          ))}
        </ol>
      </div>

      <h2
        id={headingId}
        ref={headingRef}
        tabIndex={-1}
        className={`${styles.heading} ${styles.noPrint}`}
      >
        {current.title}
      </h2>
      <p className={`${styles.intro} ${styles.noPrint}`}>{current.intro}</p>

      <div className={step >= 1 && step <= 3 ? styles.layout : undefined}>
        <div>
          {step === 0 && (
            <div className={styles.panel}>
              <label htmlFor={`${uid}-problem`} className={styles.label}>
                Describe the problem <span aria-hidden="true">*</span>
              </label>
              <textarea
                id={`${uid}-problem`}
                className={styles.textarea}
                rows={5}
                maxLength={PROBLEM_MAX}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="e.g. Our orders come in on WhatsApp and we lose track of them…"
                aria-required="true"
                aria-invalid={Boolean(stepError)}
                aria-describedby={`${uid}-count${stepError ? ` ${errorId}` : ''}`}
              />
              <span id={`${uid}-count`} className={styles.hint}>
                {problem.length} / {PROBLEM_MAX}
              </span>
              <fieldset className={styles.choice}>
                <legend className={styles.choiceLegend}>
                  What kind of business? <span className={styles.optional}>(optional)</span>
                </legend>
                <div className={styles.choiceRow}>
                  {BUSINESS_TYPES.map((t) => (
                    <label
                      key={t}
                      className={`${styles.pill} ${businessType === t ? styles.pillOn : ''}`}
                    >
                      <input
                        type="radio"
                        name={`${uid}-biz`}
                        className={styles.srOnly}
                        checked={businessType === t}
                        onChange={() => setBusinessType(t)}
                      />
                      <span className={styles.pillLabel}>{t}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 1 && (
            <div className={styles.panel}>
              {[
                ['Products', PRODUCTS],
                ['Services', SERVICES],
              ].map(([title, items]) => (
                <fieldset key={title} className={styles.choice}>
                  <legend className={styles.choiceLegend}>{title}</legend>
                  <div className={styles.pickGrid}>
                    {items.map((item) => {
                      const on = selected.includes(item.slug);
                      return (
                        <label
                          key={item.slug}
                          className={`${styles.pick} ${on ? styles.pickOn : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => onToggle(item.slug)}
                            className={styles.checkbox}
                          />
                          <span>
                            <span className={styles.pickName}>{item.name}</span>
                            <span className={styles.pickTag}>{item.tagline}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className={styles.panel}>
              <fieldset className={`${styles.choice} ${styles.newClient}`}>
                <legend className={styles.choiceLegend}>Is this your first project with me?</legend>
                <div className={styles.choiceRow}>
                  {[
                    [
                      true,
                      'Yes, first project',
                      `Launch rate R${RATES[NEW_CLIENT_RATE].hourlyZar}/hr`,
                    ],
                    [
                      false,
                      "No, I've worked with you",
                      `Standard rate R${RATES[BASE_RATE].hourlyZar}/hr`,
                    ],
                  ].map(([value, label, hint]) => (
                    <label
                      key={label}
                      className={`${styles.pill} ${newClient === value ? styles.pillOn : ''}`}
                    >
                      <input
                        type="radio"
                        name={`${uid}-new`}
                        className={styles.srOnly}
                        checked={newClient === value}
                        onChange={() => setNewClient(value)}
                      />
                      <span className={styles.pillLabel}>{label}</span>
                      <span className={styles.pillHint}>{hint}</span>
                    </label>
                  ))}
                </div>
                <p className={styles.hint}>
                  The launch rate is for a first project and is confirmed on our call. No account
                  needed.
                </p>
              </fieldset>
              {scope.selected.map((slug) => (
                <section key={slug} className={styles.itemBlock} aria-label={getItem(slug).name}>
                  <h3 className={styles.itemTitle}>{getItem(slug).name}</h3>
                  <ItemOptions
                    item={getItem(slug)}
                    opts={scope.options[slug]}
                    onChange={(patch) => patchOptions(slug, patch)}
                  />
                </section>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className={styles.panel}>
              <DetailsForm
                values={contact}
                onChange={(patch) => setContact((c) => ({ ...c, ...patch }))}
                onSubmit={submit}
                onBack={() => go(2)}
                submitting={submitting}
              />
            </div>
          )}

          {step === 4 && quote && (
            <QuoteSheet
              quote={quote}
              scope={scope}
              estimate={estimate}
              contact={contact}
              sendFailed={sendFailed}
              onEdit={() => go(2)}
            />
          )}

          {stepError && (
            <p id={errorId} role="alert" className={styles.submitError}>
              {stepError}
            </p>
          )}

          {step <= 2 && (
            <div className={styles.nav}>
              {step > 0 && (
                <button type="button" className={styles.secondary} onClick={() => go(step - 1)}>
                  ← Back
                </button>
              )}
              <button type="button" className={styles.primary} onClick={next}>
                Next →
              </button>
            </div>
          )}
        </div>

        {step >= 1 && step <= 3 && (
          <aside className={styles.summary} aria-label="Running estimate">
            <h3 className={styles.smallHeading}>Running estimate</h3>
            {scope.selected.length === 0 ? (
              <p className={styles.hint}>Nothing picked yet.</p>
            ) : (
              <ul className={styles.summaryList}>
                {scope.selected.map((slug) => (
                  <li key={slug}>{getItem(slug).name}</li>
                ))}
              </ul>
            )}
            <dl className={styles.summaryTotals} aria-live="polite">
              <div>
                <dt>Setup</dt>
                <dd className={styles.mono}>{formatZar(estimate.totals.setupZar)}</dd>
              </div>
              <div>
                <dt>Monthly</dt>
                <dd className={styles.mono}>{formatZar(estimate.totals.monthlyZar)}/mo</dd>
              </div>
            </dl>
            {estimate.needsCall && (
              <p className={styles.hint}>This one is best scoped on a call.</p>
            )}
            {PRICING_STATUS === 'placeholder' && <p className={styles.hint}>Indicative pricing.</p>}
          </aside>
        )}
      </div>
    </section>
  );
}

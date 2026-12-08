import { useCallback, useState } from 'react';
import { CAPABILITIES, PRODUCTS, SERVICES } from '../../data/catalog.js';
import { PRICING_STATUS, RATES } from '../../data/pricing.js';
import { formatZar } from '../../lib/estimator/format.js';
import OfferCard from './OfferCard.jsx';
import Estimator from './Estimator/Estimator.jsx';
import styles from './Services.module.css';

/**
 * /services — products (GO2TECH), Dawūd's hourly services, capabilities and
 * the ZAR estimator. Selection lives here so "Add to estimate" on a card and
 * the estimator's own picker share one source of truth.
 */
export default function Services() {
  const [selected, setSelected] = useState(/** @type {string[]} */ ([]));

  const toggle = useCallback((slug) => {
    setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);

  const addAndJump = useCallback((slug) => {
    setSelected((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
    document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className={styles.page}>
      <header className={`${styles.hero} ${styles.noPrint}`}>
        <p className={styles.eyebrow}>Services &amp; products</p>
        <h1 className={styles.title}>
          Tell me the problem. <span className={styles.accent}>Get a price in rands.</span>
        </h1>
        <p className={styles.lede}>
          Ready-made systems from GO2TECH, or my hands on your build. Describe what you need and the
          estimator gives you an itemised quote you can save as a PDF.
        </p>
        <ul className={styles.rates} aria-label="Hourly rates">
          {Object.values(RATES).map((r) => (
            <li key={r.label} className={styles.rate}>
              <span className={styles.rateValue}>{formatZar(r.hourlyZar)}/hr</span>
              <span className={styles.rateLabel}>
                {r.label} · {r.note}
              </span>
            </li>
          ))}
        </ul>
        <a href="#estimator" className={styles.cta}>
          Start your estimate →
        </a>
        {PRICING_STATUS === 'placeholder' && (
          <p className={styles.badge}>Indicative pricing · confirmed on a call</p>
        )}
      </header>

      <section className={`${styles.section} ${styles.noPrint}`} aria-labelledby="products-h">
        <h2 id="products-h" className={styles.sectionTitle}>
          Products
        </h2>
        <p className={styles.sectionIntro}>Proven systems, set up and adapted for your business.</p>
        <div className={styles.grid}>
          {PRODUCTS.map((item) => (
            <OfferCard
              key={item.slug}
              item={item}
              added={selected.includes(item.slug)}
              onAdd={addAndJump}
            />
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.noPrint}`} aria-labelledby="services-h">
        <h2 id="services-h" className={styles.sectionTitle}>
          Services
        </h2>
        <p className={styles.sectionIntro}>My time, by the hour, on the work you need done.</p>
        <div className={styles.grid}>
          {SERVICES.map((item) => (
            <OfferCard
              key={item.slug}
              item={item}
              added={selected.includes(item.slug)}
              onAdd={addAndJump}
            />
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.noPrint}`} aria-labelledby="caps-h">
        <h2 id="caps-h" className={styles.sectionTitle}>
          What I can do
        </h2>
        <ul className={styles.caps}>
          {CAPABILITIES.map((c) => (
            <li key={c} className={styles.cap}>
              {c}
            </li>
          ))}
        </ul>
      </section>

      <Estimator selected={selected} onToggle={toggle} />
    </div>
  );
}

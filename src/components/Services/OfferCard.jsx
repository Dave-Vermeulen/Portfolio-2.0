import { memo } from 'react';
import { HiCheck, HiPlus } from 'react-icons/hi';
import { startingPrice } from '../../lib/estimator/engine.js';
import { formatStartingPrice } from '../../lib/estimator/format.js';
import styles from './Services.module.css';

/**
 * One product or service. The "From R…" label comes from the engine, so it
 * can never disagree with the estimate (go2tech's single-source rule).
 *
 * @param {{ item: import('../../data/catalog.js').CatalogItem, added: boolean, onAdd: (slug: string) => void }} props
 */
function OfferCard({ item, added, onAdd }) {
  const from = formatStartingPrice(startingPrice(item));
  const headingId = `offer-${item.slug}`;
  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles.cardTitle}>
        {item.name}
      </h3>
      <p className={styles.cardTagline}>{item.tagline}</p>
      <p className={styles.cardSummary}>{item.summary}</p>
      <ul className={styles.cardList}>
        {item.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className={styles.cardFoot}>
        {from && <p className={styles.price}>{from}</p>}
        <button
          type="button"
          className={`${styles.add} ${added ? styles.addOn : ''}`}
          onClick={() => onAdd(item.slug)}
          aria-label={added ? `${item.name} is in your estimate` : `Add ${item.name} to estimate`}
        >
          {added ? <HiCheck aria-hidden="true" /> : <HiPlus aria-hidden="true" />}
          {added ? 'In estimate' : 'Add to estimate'}
        </button>
      </div>
    </article>
  );
}

export default memo(OfferCard);

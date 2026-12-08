import { useState } from 'react';
import { QUOTES } from '../../data/quotes.js';
import styles from './About.module.css';

const pick = (except) => {
  if (QUOTES.length < 2) return 0;
  let i = except;
  while (i === except) i = Math.floor(Math.random() * QUOTES.length);
  return i;
};

/**
 * A quote picked at random on each page load (chosen before first paint, so
 * nothing shifts), plus a button to shuffle to another one.
 */
export default function RandomQuote() {
  const [index, setIndex] = useState(() => pick(-1));
  const quote = QUOTES[index];

  return (
    <figure className={styles.quoteFigure}>
      <blockquote className={styles.quoteText} aria-live="polite">
        {/* Keyed so a new quote eases in; the live region itself stays mounted. */}
        <p key={index} className="enter">
          &ldquo;{quote.text}&rdquo;
        </p>
      </blockquote>
      <figcaption className={styles.cite}>
        — {quote.author}, <cite>{quote.source}</cite>
      </figcaption>
      <button type="button" className={styles.quoteShuffle} onClick={() => setIndex(pick(index))}>
        Another quote ↻
      </button>
    </figure>
  );
}

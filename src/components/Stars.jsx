import styles from './Stars.module.css';

/**
 * Living night sky: deep-space gradient, drifting nebulae, three parallax
 * star layers, twinkling stars and the odd shooting star. Pure CSS (no
 * canvas, no runtime JS); every animation stops under reduced motion.
 */
export default function Stars() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.nebula1} />
      <div className={styles.nebula2} />
      <div className={styles.nebula3} />
      <div className={styles.layer1} />
      <div className={styles.layer2} />
      <div className={styles.layer3} />
      <div className={styles.tw1} />
      <div className={styles.tw2} />
      <div className={styles.tw3} />
      <span className={styles.shoot1} />
      <span className={styles.shoot2} />
    </div>
  );
}

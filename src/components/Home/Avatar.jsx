import { useEffect, useRef, useState } from 'react';
import myImg from '../../Assets/avatar.svg';
import { AVATAR_REACTIONS, AVATAR_REACTION_MS } from '../../data/avatar.js';
import { useAvatarMotion } from '../../hooks/useAvatarMotion.js';
import styles from './Avatar.module.css';

/**
 * The home portrait, alive: springy pointer-follow tilt with a depth halo,
 * idle breathing and look-around, and a reaction + speech bubble on press.
 *
 * Layers (outside → in), so each motion composes without fighting:
 *   .stage  — spring tilt + lean (JS custom properties) and proximity glow
 *   .float  — idle breathing (CSS)
 *   .react  — one-shot reaction keyframes (wave / hop / spin / nod)
 *   img
 */
export default function Avatar() {
  const stageRef = useAvatarMotion({ maxDeg: 16 });
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const react = () => {
    const next = AVATAR_REACTIONS[count % AVATAR_REACTIONS.length];
    setCount((c) => c + 1);
    // Re-trigger the same keyframes on repeat presses: clear, then set next frame.
    setActive(null);
    requestAnimationFrame(() => setActive(next));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), AVATAR_REACTION_MS);
  };

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        ref={stageRef}
        className={styles.stage}
        onClick={react}
        aria-label="Say hi to Dawūd’s avatar"
      >
        <span className={styles.halo} aria-hidden="true" />
        <span className={styles.orbit} aria-hidden="true" />
        <span className={styles.float}>
          <span className={`${styles.react} ${active ? styles[active.anim] : ''}`}>
            <img
              src={myImg}
              alt="Stylised portrait of Dawūd Vermeulen in a royal blue hoodie"
              width="350"
              height="350"
              decoding="async"
              loading="lazy"
              className={styles.img}
              draggable="false"
            />
          </span>
        </span>
      </button>
      <p className={`${styles.bubble} ${active ? styles.bubbleOn : ''}`} aria-live="polite">
        {active?.line ?? ''}
      </p>
      <p className={styles.tip} aria-hidden="true">
        Click or tap me
      </p>
    </div>
  );
}

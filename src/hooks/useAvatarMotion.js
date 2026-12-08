import { useEffect, useRef } from 'react';

/**
 * Drives the home avatar's "alive" motion with a small spring simulation.
 * Writes CSS custom properties on the stage element — no React re-renders.
 *
 *  --rx / --ry   3-D tilt toward the pointer (deg), springy with overshoot
 *  --tx / --ty   small lean toward the pointer (px); the halo uses the inverse
 *  --near        0…1 how close the pointer is to the avatar (glow + scale)
 *
 * Behaviours:
 *  - Follows the pointer anywhere on the page (mouse, pen and touch).
 *  - Idle for a few seconds → slowly "looks around" on its own.
 *  - A fast swipe kicks the spring for a little wobble.
 *  - Pauses when off-screen or the tab is hidden.
 *  - Opts out entirely under `prefers-reduced-motion`.
 *
 * @param {{ maxDeg?: number, stiffness?: number, damping?: number, idleMs?: number }} [opts]
 * @returns {import('react').MutableRefObject<HTMLElement | null>}
 */
export function useAvatarMotion({
  maxDeg = 16,
  stiffness = 0.06,
  damping = 0.82,
  idleMs = 3500,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let near = 0;
    let nearTarget = 0;
    let lastMove = performance.now();
    let last = { x: 0, y: 0, t: performance.now() };
    let raf = 0;
    let visible = true;

    const onMove = (e) => {
      const now = performance.now();
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;

      // Fast swipe → kick the spring (px per ms across the screen).
      const dt = Math.max(16, now - last.t);
      const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y) / dt;
      if (speed > 2.2) {
        vel.x += (Math.random() - 0.5) * 0.35;
        vel.y += (Math.random() - 0.5) * 0.25;
      }
      last = { x: e.clientX, y: e.clientY, t: now };
      lastMove = now;

      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      nearTarget = Math.max(0, 1 - d / (Math.max(r.width, r.height) * 1.1));
    };

    const onLeave = () => {
      nearTarget = 0;
    };

    const tick = (now) => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      let tx = target.x;
      let ty = target.y;
      // Idle: look around on a slow, wandering path.
      if (now - lastMove > idleMs) {
        const t = now / 1000;
        tx = Math.sin(t * 0.55) * 0.6 + Math.sin(t * 1.3) * 0.15;
        ty = Math.cos(t * 0.4) * 0.35;
        nearTarget = 0;
      }
      // Damped spring toward the target (overshoots slightly, then settles).
      vel.x = (vel.x + (tx - pos.x) * stiffness) * damping;
      vel.y = (vel.y + (ty - pos.y) * stiffness) * damping;
      pos.x += vel.x;
      pos.y += vel.y;
      near += (nearTarget - near) * 0.08;

      el.style.setProperty('--ry', `${(pos.x * maxDeg).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-pos.y * maxDeg * 0.55).toFixed(2)}deg`);
      el.style.setProperty('--tx', `${(pos.x * 10).toFixed(2)}px`);
      el.style.setProperty('--ty', `${(pos.y * 6).toFixed(2)}px`);
      el.style.setProperty('--near', near.toFixed(3));
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(el);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', start);
    start();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', start);
      ['--rx', '--ry', '--tx', '--ty', '--near'].forEach((p) => el.style.removeProperty(p));
    };
  }, [maxDeg, stiffness, damping, idleMs]);

  return ref;
}

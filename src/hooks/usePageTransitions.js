import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { loaderFor } from '../routes.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Smooth page-to-page transitions with the View Transitions API, as a
 * progressive enhancement: browsers without it (or with reduced motion on)
 * navigate exactly as before. The next page's chunk is loaded first, so the
 * transition animates into the real page, never a blank Suspense frame.
 */
export function usePageTransitions() {
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof document.startViewTransition !== 'function') return undefined;
    /** @type {ViewTransition | null} */
    let current = null;
    let clicks = 0;

    const onClick = async (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const a = event.target.closest?.('a[href]');
      if (!a || a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const samePage = url.pathname === window.location.pathname;
      if (samePage || reducedMotion()) return;

      event.preventDefault();
      const seq = ++clicks;
      try {
        await loaderFor(url.pathname)?.();
      } catch {
        // Chunk failed to load: fall through and let the router handle it.
      }
      if (seq !== clicks) return; // a newer click wins
      const go = () => navigate(url.pathname + url.search + url.hash);
      // Never overlap transitions (overlaps abort with errors): if one is
      // still running, navigate instantly instead.
      if (current) return go();
      const t = document.startViewTransition(() => flushSync(go));
      current = t;
      // An aborted transition rejects these; the navigation still happens.
      const ignore = () => {};
      t.ready.catch(ignore);
      t.updateCallbackDone.catch(ignore);
      t.finished.catch(ignore).finally(() => {
        current = null;
      });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [navigate]);
}

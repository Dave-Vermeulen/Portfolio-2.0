import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'dv-theme';
const root = () => document.documentElement;

/**
 * The theme lives in ONE place: `<html data-theme>`, set before first paint
 * by the inline script in index.html (localStorage → prefers-color-scheme →
 * dark). Every component reads that attribute, so a toggle updates all of
 * them at once (Cal.com embed, GitHub calendar, toggle button).
 * @returns {'light' | 'dark'}
 */
const read = () => (root().dataset.theme === 'light' ? 'light' : 'dark');

/** @param {() => void} onChange */
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'dark');
  const toggle = useCallback(() => {
    const next = read() === 'dark' ? 'light' : 'dark';
    root().dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode / storage disabled: the theme still applies for this visit.
    }
  }, []);
  return { theme, toggle };
}

/**
 * The app's pages, defined once. App.jsx builds lazy routes from this;
 * page transitions preload a page's chunk from it before animating; a test
 * keeps it in step with SEO meta and the sitemap.
 * Home is eager (the landing page must paint fast), so it has no loader.
 */
export const ROUTES = [
  { path: '/', load: null },
  { path: '/about', load: () => import('./components/About/About.jsx') },
  { path: '/project', load: () => import('./components/Projects/Projects.jsx') },
  { path: '/resume', load: () => import('./components/Resume/ResumeNew.jsx') },
  { path: '/services', load: () => import('./components/Services/Services.jsx') },
  { path: '/contact', load: () => import('./components/Contact/Contact.jsx') },
];

export const NOT_FOUND_LOAD = () => import('./components/NotFound/NotFound.jsx');

/** @param {string} pathname */
export const loaderFor = (pathname) =>
  ROUTES.find((r) => r.path === pathname)?.load ?? (pathname === '/' ? null : NOT_FOUND_LOAD);

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { NOT_FOUND_META, ROUTE_META, SITE_URL } from '../data/seo.js';

/** Set (or create) a <meta>/<link> in <head>. */
function setHead(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key, isProperty) => () => {
  const el = document.createElement('meta');
  el.setAttribute(isProperty ? 'property' : 'name', key);
  return el;
};

/**
 * Keeps <head> in step with the route: unique title, description, canonical
 * and social tags per page (from src/data/seo.js). Renders nothing.
 */
export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const known = ROUTE_META[path];
    const { title, description } = known ?? NOT_FOUND_META;
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;

    document.title = title;
    setHead('meta[name="description"]', meta('description'), 'content', description);
    setHead('meta[property="og:title"]', meta('og:title', true), 'content', title);
    setHead(
      'meta[property="og:description"]',
      meta('og:description', true),
      'content',
      description
    );
    setHead('meta[property="og:url"]', meta('og:url', true), 'content', url);
    setHead('meta[name="twitter:title"]', meta('twitter:title'), 'content', title);
    setHead(
      'meta[name="twitter:description"]',
      meta('twitter:description'),
      'content',
      description
    );
    setHead(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      'href',
      url
    );
    // Unknown routes render the 404 page: keep them out of the index.
    setHead('meta[name="robots"]', meta('robots'), 'content', known ? 'index, follow' : 'noindex');
  }, [pathname]);

  return null;
}

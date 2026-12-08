import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import RouteMeta from './components/RouteMeta.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Stars from './components/Stars.jsx';
// Home stays eager — it's the landing page and must paint fast.
import Home from './components/Home/Home.jsx';
import { usePageTransitions } from './hooks/usePageTransitions.js';
import { NOT_FOUND_LOAD, ROUTES } from './routes.js';

// All other routes lazy, from the one route table (src/routes.js). Landing
// on "/" only pays for Home + navbar + footer; the rest loads on click.
const PAGES = ROUTES.map((r) => ({ path: r.path, Page: r.load ? lazy(r.load) : Home }));
const NotFound = lazy(NOT_FOUND_LOAD);

/** Router-aware app-wide behaviour (needs to sit inside BrowserRouter). */
function PageTransitions() {
  usePageTransitions();
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Stars />
      <Navbar />
      <ScrollToTop />
      <PageTransitions />
      <RouteMeta />
      <main id="main">
        <Suspense fallback={null}>
          <Routes>
            {PAGES.map(({ path, Page }) => (
              <Route key={path} path={path} element={<Page />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
}

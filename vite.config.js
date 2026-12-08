import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { renderSeoHtml } from './scripts/seo-html.js';

/** Home meta + JSON-LD from src/data (one source of truth). */
const seoHtml = () => ({
  name: 'seo-html',
  transformIndexHtml: { order: 'pre', handler: renderSeoHtml },
});

export default defineConfig({
  plugins: [react(), seoHtml()],
  server: { port: 3000, open: true },
  build: {
    outDir: 'build',
    sourcemap: false,
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
  },
  // Vite 8 (Rolldown) changed CJS default-import interop; react-github-calendar's CJS
  // build (-> react-activity-calendar) then renders an object (React #130). Keep pre-8 behavior.
  legacy: { inconsistentCjsInterop: true },
  // Vitest = unit tests in src/; e2e/ is run by Playwright.
  test: { include: ['src/**/*.test.js'] },
});

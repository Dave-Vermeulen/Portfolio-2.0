import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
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
  assetsInclude: ['**/*.pdf'],
  // Vitest = unit tests in src/; e2e/ is run by Playwright.
  test: { include: ['src/**/*.test.js'] },
});

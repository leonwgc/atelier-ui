import { defineConfig } from 'vite';
import { exampleSource } from './exampleSource.ts';

import { propExampleSource } from './propExampleSource';

export default defineConfig(({ command }) => ({
  root: 'demo',
  plugins: [exampleSource(), propExampleSource()],
  // The development server stays at /; the built demo is served as a repo site.
  base: command === 'build' ? '/atelier-ui/' : '/',
  server: { host: '0.0.0.0', port: 4000 },
  build: { outDir: '../docs', emptyOutDir: true },
}));

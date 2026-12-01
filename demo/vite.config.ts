import { defineConfig } from 'vite';
import { exports as packageExports } from '../package.json';
import { tokens } from '../design-tokens.json';
import { exampleSource } from './exampleSource.ts';

import { propExampleSource } from './propExampleSource';

const componentEntries = Object.entries(packageExports).filter(([path]) =>
  path !== '.' && path !== './form' && path !== './locale' && !path.startsWith('./resolvers/'));
const typedEntries = componentEntries.filter(([, entry]) => entry.types?.endsWith('.d.ts'));
const themeVariables = new Set(Object.values(tokens).flatMap(group => Object.values(group).map(token => token.cssVariable)));

export default defineConfig(({ command }) => ({
  root: 'demo',
  define: {
    __ATELIER_STATS__: JSON.stringify({
      modules: componentEntries.length,
      typedPercent: Math.round(100 * typedEntries.length / componentEntries.length),
      themeVariables: themeVariables.size,
    }),
  },
  plugins: [exampleSource(), propExampleSource()],
  // The development server stays at /; the built demo is served as a repo site.
  base: command === 'build' ? '/atelier-ui/' : '/',
  server: { host: '0.0.0.0', port: 4000 },
  build: { outDir: '../docs', emptyOutDir: true },
}));

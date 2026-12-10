import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const here = resolve(import.meta.dirname);

export default defineConfig({
  root: resolve(here, 'web'),
  base: './',
  publicDir: resolve(here, 'web/public'),
  build: {
    outDir: here,
    emptyOutDir: false,
    assetsDir: 'assets',
    sourcemap: false,
    cssCodeSplit: false,
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});

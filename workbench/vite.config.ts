import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');

export default defineConfig({
  root: resolve(__dirname, 'app'),
  plugins: [svelte(), viteSingleFile()],
  resolve: {
    dedupe: ['svelte', 'bits-ui', 'zod'],
    alias: {
      plibui: resolve(repoRoot, 'src/lib')
    }
  },
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 100_000_000,
    cssCodeSplit: false
  },
  server: {
    host: '127.0.0.1',
    port: 5190,
    fs: {
      allow: [repoRoot]
    }
  }
});

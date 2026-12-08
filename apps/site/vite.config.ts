// The public site: a landing page plus the full component gallery. The gallery's code lives
// in apps/playground; this config reuses the playground's plugins and aliases and builds
// both pages into ./dist for Cloudflare (see wrangler.jsonc).
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import playground from '../playground/vite.config.ts'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  ...playground,
  root: here('.'),
  base: '/',
  publicDir: here('public'),
  server: { fs: { allow: [here('../..')] } },
  build: {
    ...playground.build,
    outDir: here('dist'),
    emptyOutDir: true,
    rollupOptions: { input: { index: here('index.html'), components: here('components/index.html') } },
  },
})

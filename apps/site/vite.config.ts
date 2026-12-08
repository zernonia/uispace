// The public site: a docs-style shell (sidebar, browse shelves, a page per component) that
// reuses the playground's plugins and examples. The catalogue comes from the registry specs
// at build time, and every route is pre-rendered to its own HTML file for search engines.
import { defineConfig, type Plugin } from 'vite'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import playground from '../playground/vite.config.ts'
import { buildCatalog } from './catalog.mjs'
import { page, sidebar, meta, parse, SITE } from './src/render.ts'
import { KINDS } from './src/catalog.ts'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function site(): Plugin {
  let catalog: Awaited<ReturnType<typeof buildCatalog>> = []
  return {
    name: 'uiverse-site',
    async buildStart() {
      catalog = await buildCatalog()
    },
    resolveId: (id) => (id === 'virtual:catalog' ? '\0virtual:catalog' : null),
    load: (id) => (id === '\0virtual:catalog' ? `export default ${JSON.stringify(catalog)}` : null),
    // Dev: serve the shell for every route (the app renders it).
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '/'
        if (req.method === 'GET' && !url.includes('.') && !url.startsWith('/@') && !url.startsWith('/node_modules')) req.url = '/index.html'
        next()
      })
    },
    closeBundle() {
      const out = here('dist')
      const shell = readFileSync(join(out, 'index.html'), 'utf8')
      const routes = ['/', ...KINDS.map((k) => `/browse/${k.id}/`), ...catalog.map((c) => `/c/${c.slug}/`), ...catalog.map((c) => `/preview/${c.slug}/`), '/installation/', '/pricing/']
      const write = (path: string, file: string) => {
        const route = parse(path)
        const m = meta(catalog as never, route)
        const html = shell
          .replace('<title>uiverse</title>', `<title>${esc(m.title)}</title>`)
          .replace('<meta name="description" content="">', `<meta name="description" content="${esc(m.description)}">`)
          .replace('<link rel="canonical" href="">', `<link rel="canonical" href="${SITE}${path}">`)
          .replace('<meta property="og:title" content="">', `<meta property="og:title" content="${esc(m.title)}">`)
          .replace('<meta property="og:description" content="">', `<meta property="og:description" content="${esc(m.description)}">`)
          .replace('<aside class="side" id="side"></aside>', `<aside class="side" id="side">${sidebar(catalog as never, route)}</aside>`)
          .replace('<main class="main" id="view" data-route=""></main>', `<main class="main" id="view" data-route="${path}">${page(catalog as never, route)}</main>`)
          .replace('<body>', `<body data-page="${route.page}">`)
        const target = join(out, file)
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, html)
      }
      for (const path of routes) write(path, path === '/' ? 'index.html' : `${path.slice(1)}index.html`)
      write('/404/', '404.html')
      const urls = routes.filter((r) => !r.startsWith('/preview/'))
      writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`)
      writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /preview/\nSitemap: ${SITE}/sitemap.xml\n`)
    },
  }
}

export default defineConfig({
  ...playground,
  root: here('.'),
  base: '/',
  publicDir: here('public'),
  server: { fs: { allow: [here('../..')] } },
  plugins: [site(), ...(playground.plugins ?? [])],
  build: {
    ...playground.build,
    outDir: here('dist'),
    emptyOutDir: true,
    rollupOptions: { input: { index: here('index.html') } },
  },
})

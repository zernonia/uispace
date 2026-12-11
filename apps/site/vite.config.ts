// The public site: a docs-style shell (sidebar, browse shelves, a page per component) that
// reuses the playground's plugins and examples. The catalogue comes from the registry specs
// at build time, and every route is pre-rendered to its own HTML file for search engines.
import { defineConfig, type Plugin } from 'vite'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import playground from '../playground/vite.config.ts'
import { buildCatalog } from './catalog.mjs'
import { buildDocs } from './docs.mjs'
import { buildRegistry } from './registry.mjs'
import { page, sidebar, meta, parse, SITE } from './src/render.ts'
import { KINDS } from './src/catalog.ts'
import { PRO } from './flags.mjs'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function site(): Plugin {
  let catalog: Awaited<ReturnType<typeof buildCatalog>> = []
  let docs: Record<string, any> = {}
  return {
    name: 'uiverse-site',
    async buildStart() {
      catalog = await buildCatalog()
      docs = await buildDocs(catalog)
    },
    // The catalogue is small and always loaded; each page's docs is its own chunk.
    resolveId: (id) => (id === 'virtual:catalog' || id === 'virtual:docs' || id.startsWith('virtual:doc:') ? `\0${id}` : null),
    load(id) {
      if (id === '\0virtual:catalog') return `export default ${JSON.stringify(catalog)}`
      if (id === '\0virtual:docs') return `export default {${Object.keys(docs).map((s) => `${JSON.stringify(s)}: () => import(${JSON.stringify(`virtual:doc:${s}`)})`).join(',')}}`
      if (id.startsWith('\0virtual:doc:')) return `export default ${JSON.stringify(docs[id.slice('\0virtual:doc:'.length)] ?? null)}`
      return null
    },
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
      // Rollup calls this after a failed build too; leave the real error to be seen.
      if (!existsSync(join(out, 'index.html'))) return
      const shell = readFileSync(join(out, 'index.html'), 'utf8')
      const variants = Object.values(docs).flatMap((d: any) => d.demos.map((v: any) => v.id))
      const routes = ['/', ...KINDS.map((k) => `/browse/${k.id}/`), ...catalog.map((c) => `/c/${c.slug}/`), ...[...catalog.map((c) => c.slug), ...variants].map((s) => `/preview/${s}/`), '/installation/', '/ai/', ...(PRO ? ['/pricing/'] : [])]
      const write = (path: string, file: string) => {
        const route = parse(path)
        const m = meta(catalog as never, route)
        const html = shell
          .replace('<title>uiverse</title>', () => `<title>${esc(m.title)}</title>`)
          .replace('<meta name="description" content="">', () => `<meta name="description" content="${esc(m.description)}">`)
          .replace('<link rel="canonical" href="">', () => `<link rel="canonical" href="${SITE}${path}">`)
          .replace('<meta property="og:title" content="">', () => `<meta property="og:title" content="${esc(m.title)}">`)
          .replace('<meta property="og:description" content="">', () => `<meta property="og:description" content="${esc(m.description)}">`)
          .replace('<aside class="side" id="side"></aside>', () => `<aside class="side" id="side">${sidebar(catalog as never, route)}</aside>`)
          .replace('<main class="main" id="view" data-route=""></main>', () => `<main class="main" id="view" data-route="${path}">${page(catalog as never, route, route.page === 'detail' ? docs[route.slug] : undefined)}</main>`)
          .replace('<body>', () => `<body data-page="${route.page}">`)
        const target = join(out, file)
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, html)
      }
      for (const path of routes) write(path, path === '/' ? 'index.html' : `${path.slice(1)}index.html`)
      write('/404/', '404.html')
      // Markdown for every component (Copy Markdown, and for AI tools), plus an llms.txt index.
      for (const c of catalog) if (docs[c.slug]) writeFileSync(join(out, 'c', c.slug, 'index.md'), docs[c.slug].markdown)
      writeFileSync(join(out, 'llms.txt'), `# uiverse\n\n> Every component, every framework: ${PRO ? 'primitives, UI components, blocks, charts, page templates, Three.js shaders and WebGL' : 'primitives, UI components, blocks, charts and page templates'} for React, Vue, Svelte, Solid, Angular and Web Components.\n\n## Install\n\nuiverse is a shadcn registry. React: add \`"registries": { "@uiverse": "${SITE}/r/{name}.json" }\` to components.json, then \`npx shadcn@latest add @uiverse/<slug>\`. Vue: the same with \`${SITE}/r/shadcn-vue/{name}.json\` and \`npx shadcn-vue@latest add @uiverse/<slug>\`. Svelte: \`npx shadcn-svelte@latest add ${SITE}/r/shadcn-svelte/<slug>.json\`. Each item installs its packages and the theme (\`@import "@uiverse/theme"\`).\n\n## Components\n\n${catalog.map((c) => `- [${c.title}](${SITE}/c/${c.slug}/index.md): ${c.description}`).join('\n')}\n`)
      buildRegistry(catalog, docs, out, SITE)
      const urls = routes.filter((r) => !r.startsWith('/preview/'))
      writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`)
      writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /preview/\nSitemap: ${SITE}/sitemap.xml\n`)
    },
  }
}

// Without Pro on the site, the Pro scenes and the templates built on them must not ship in its
// bundle either: the playground's demo globs reach every demo, so their files load as empty stubs,
// and nothing then imports @uiverse/pro or three.
async function withoutPro(): Promise<Plugin> {
  const templates = (await import('../../registry/templates.mjs')).default as { slug: string; sections: [string, unknown, { backdrop?: string }?][] }[]
  const pro = new Set(readdirSync(here('../../registry/pro')))
  const hidden = new Set([...pro, ...templates.filter((t) => t.sections.some(([, , o]) => o?.backdrop && pro.has(o.backdrop))).map((t) => t.slug)])
  const demo = /\/(?:animated\/(?:react|vue|svelte|solid|angular|web|template-content)|generated-templates\/[a-z]+)\/([a-z0-9-]+?)(?:--[a-z0-9-]+)?\.(tsx|vue|svelte|ts)(\?.*)?$/
  return {
    name: 'uiverse-site-without-pro',
    enforce: 'pre',
    load(id) {
      if (/@uiverse\/pro\/styles\.css$|packages\/pro\/.*\.css$/.test(id)) return ''
      const m = demo.exec(id)
      if (!m || !hidden.has(m[1])) return null
      if (m[3]?.includes('raw')) return 'export default ""'
      return m[2] === 'vue' ? '<template><div /></template>' : m[2] === 'svelte' ? '<div></div>' : 'export {}'
    },
  }
}

export default defineConfig({
  ...playground,
  root: here('.'),
  base: '/',
  publicDir: here('public'),
  server: { fs: { allow: [here('../..')] } },
  plugins: [site(), ...(PRO ? [] : [withoutPro()]), ...(playground.plugins ?? [])],
  build: {
    ...playground.build,
    outDir: here('dist'),
    emptyOutDir: true,
    rollupOptions: { input: { index: here('index.html') } },
  },
})

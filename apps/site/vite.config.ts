// The public site: a docs-style shell (sidebar, browse shelves, a page per component) that
// reuses the playground's plugins and examples. The catalogue comes from the registry specs
// at build time, and every route is pre-rendered to its own HTML file for search engines.
import { execFileSync } from 'node:child_process'
import { defineConfig, type Plugin } from 'vite'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { crc32 } from 'node:zlib'
import { createHash } from 'node:crypto'
import playground from '../playground/vite.config.ts'
import { buildCatalog } from './catalog.mjs'
import { buildDocs } from './docs.mjs'
import { buildRegistry } from './registry.mjs'
import { VIEWS as STUDIO_VIEWS } from './src/docs-studio.ts'
import { page, meta, parse, sheetName, SITE, REPO, DOC_PAGES, type Route } from './src/render.ts'
import { sidebar } from './src/sidebar.ts'
import { seoHead, seoPage, type SeoPage } from './src/seo.ts'
import { GUIDES } from './src/docs-howto.ts'
import { UTILS } from './src/utils-data.ts'
import { RIVALS } from './src/docs-landing.ts'
import { FW_PAGES, KINDS, pathIn, plainPath } from './src/catalog.ts'
import { PRO } from './flags.mjs'
import { pickData } from './pick-data.ts'
import { demoReader, namesOf, pageCss, wordsOf } from './page-css.ts'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** A zip with its files stored as they are (no compression): enough for a one-file skill. */
function zip(files: [string, Buffer][]) {
  const local: Buffer[] = []
  const central: Buffer[] = []
  let offset = 0
  for (const [name, data] of files) {
    const n = Buffer.from(name)
    const crc = crc32(data)
    const head = Buffer.alloc(30)
    head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt16LE(0x0800, 6); head.writeUInt16LE(0, 8)
    head.writeUInt32LE(0, 10); head.writeUInt32LE(crc, 14); head.writeUInt32LE(data.length, 18); head.writeUInt32LE(data.length, 22)
    head.writeUInt16LE(n.length, 26); head.writeUInt16LE(0, 28)
    const dir = Buffer.alloc(46)
    dir.writeUInt32LE(0x02014b50, 0); dir.writeUInt16LE(20, 4); dir.writeUInt16LE(20, 6); dir.writeUInt16LE(0x0800, 8); dir.writeUInt16LE(0, 10)
    dir.writeUInt32LE(0, 12); dir.writeUInt32LE(crc, 16); dir.writeUInt32LE(data.length, 20); dir.writeUInt32LE(data.length, 24)
    dir.writeUInt16LE(n.length, 28); dir.writeUInt32LE(0, 30); dir.writeUInt32LE(0, 34); dir.writeUInt32LE(0, 38); dir.writeUInt32LE(offset, 42)
    local.push(head, n, data)
    central.push(dir, n)
    offset += 30 + n.length + data.length
  }
  const size = central.reduce((t, b) => t + b.length, 0)
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10)
  end.writeUInt32LE(size, 12); end.writeUInt32LE(offset, 16)
  return Buffer.concat([...local, ...central, end])
}

const EXT: Record<string, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
/** A component's example files in one framework: its own demo and its docs' extra ones. */
const folders = new Map<string, string[]>()
/** Live examples that belong to a page, not to a component: the Forms page's and the guides'. */
const PAGE_DEMOS = ['form-kitchen-sink', 'form-example', 'guide']
const examples = (fw: string, slug: string): [string, string][] => ['animated', 'components', 'forms', 'guides'].flatMap((kind) => {
  const dir = here(`../playground/src/${kind}/${fw}`)
  if (!folders.has(dir)) folders.set(dir, readdirSync(dir))
  return folders.get(dir)!.filter((f) => f.endsWith(`.${EXT[fw]}`)).map((f) => f.slice(0, -EXT[fw].length - 1)).filter((n) => n === slug || n.startsWith(`${slug}--`)).map((n) => [n, `${dir}/${n}.${EXT[fw]}`] as [string, string])
})
/** What the Code tabs show for a component in one framework: `{ source, usage: { [example]: text } }`,
 *  fetched as /code/<framework>/<slug>.json. Pro sources aren't published. */
const codeOf = (fw: string, entry: { slug: string; kind: string; pro?: boolean }) => {
  const text = (path: string) => (existsSync(here(path)) ? readFileSync(here(path), 'utf8') : undefined)
  if (entry.kind === 'template') return { source: text(`../../registry/generated-templates/content/${entry.slug}.ts`), usage: { [entry.slug]: text(`../../registry/generated-templates/${fw}/${entry.slug}.${EXT[fw]}`) } }
  return { source: entry.pro ? undefined : text(`../../registry/generated/${fw}/${entry.slug}.${EXT[fw]}`), usage: Object.fromEntries(examples(fw, entry.slug).map(([name, file]) => [name, readFileSync(file, 'utf8')])) }
}

function site(): Plugin {
  let catalog: Awaited<ReturnType<typeof buildCatalog>> = []
  let docs: Record<string, any> = {}
  let demos: ReturnType<typeof demoReader> | undefined
  return {
    name: 'uispace-site',
    async buildStart() {
      catalog = await buildCatalog()
      docs = await buildDocs(catalog)
    },
    // Names are always loaded; the catalogue comes when it is searched or navigated, and each
    // page's docs is its own chunk.
    resolveId: (id) => (id === 'virtual:catalog' || id === 'virtual:docs' || id === 'virtual:names' || /^virtual:(doc|demos|demo|live):/.test(id) ? `\0${id}` : null),
    load(id) {
      if (id === '\0virtual:catalog') return `export default ${JSON.stringify(catalog)}`
      if (id === '\0virtual:names') return `export default ${JSON.stringify(catalog.map(({ slug, title, kind, category, pro }: any) => ({ slug, title, kind, category, pro })))}`
      if (id === '\0virtual:docs') return `export default {${Object.keys(docs).map((s) => `${JSON.stringify(s)}: () => import(${JSON.stringify(`virtual:doc:${s}`)})`).join(',')}}`
      // The live examples, a framework at a time (fw.ts): a list of components, then each one's examples.
      const list = /^\0virtual:demos:(\w+)$/.exec(id)
      if (list) return `export default {${[...catalog.map((c) => c.slug), ...PAGE_DEMOS].filter((s) => examples(list[1], s).length).map((s) => `${JSON.stringify(s)}: () => import('virtual:demo:${list[1]}:${s}')`).join(',')}}`
      const live = /^\0virtual:live:(\w+)$/.exec(id)
      if (live) return `export default {${catalog.map((c) => [c.slug, here(`../../registry/generated/${live[1]}/${c.slug}.${EXT[live[1]]}`)]).filter(([, f]) => existsSync(f)).map(([s, f]) => `${JSON.stringify(s)}: () => import(${JSON.stringify(f)})`).join(',')}}`
      const demo = /^\0virtual:demo:(\w+):([\w-]+)$/.exec(id)
      if (demo) return `export default {${examples(demo[1], demo[2]).map(([name, file]) => `${JSON.stringify(name)}: () => import(${JSON.stringify(file)})`).join(',')}}`
      if (id.startsWith('\0virtual:doc:')) return `export default ${JSON.stringify(docs[id.slice('\0virtual:doc:'.length)] ?? null)}`
      return null
    },
    // Every docs page's text is fetched when the page is opened (DOCS in render.ts). An import in
    // the wrong place would put it all back in the script every page loads, so that stops the build.
    generateBundle(_, bundle) {
      const files = Object.values(bundle).filter((f) => f.type === 'chunk')
      const first = files.find((f) => f.isEntry && f.name === 'index')
      const seen = new Set<string>()
      const walk = (name: string) => {
        const f = files.find((x) => x.fileName === name)
        if (!f || seen.has(name)) return
        seen.add(name)
        const docs = f.moduleIds.filter((id) => /\/apps\/site\/(src\/(docs-(?!kit)|sidebar|seo|utils-data)|data\/)|\/registry\/docs\//.test(id))
        if (docs.length) this.error(`The site's first script would carry ${docs.join(', ')}. Import it lazily, as DOCS in src/render.ts does.`)
        f.imports.forEach(walk)
      }
      if (first) walk(first.fileName)
      // What each demo is made of, while the module graph is at hand (page-css.ts).
      demos = demoReader(here('../../'), (id) => this.getModuleInfo(id))
      for (const id of [...catalog.map((c) => c.slug), ...PAGE_DEMOS.flatMap((s) => Object.keys(EXT).flatMap((fw) => examples(fw, s).map(([name]) => name))), ...Object.values(docs).flatMap((d: any) => d.demos.map((v: any) => v.id))]) demos.demo(id)
    },
    // Dev: serve the shell for every route (the app renders it).
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '/'
        const code = /^\/code\/(\w+)\/([\w-]+)\.json$/.exec(url)
        const entry = code && catalog.find((c) => c.slug === code[2])
        if (entry) { _res.setHeader('content-type', 'application/json'); return void _res.end(JSON.stringify(codeOf(code[1], entry))) }
        if (req.method === 'GET' && !url.includes('.') && !url.startsWith('/@') && !url.startsWith('/node_modules')) req.url = '/index.html'
        next()
      })
    },
    async closeBundle() {
      const out = here('dist')
      // Rollup calls this after a failed build too; leave the real error to be seen.
      if (!demos || !existsSync(join(out, 'index.html'))) return
      const shell = readFileSync(join(out, 'index.html'), 'utf8')
      const variants = Object.values(docs).flatMap((d: any) => d.demos.map((v: any) => v.id))
      // Centres the current page's link in the sidebar before the first paint (it runs once the
      // sidebar and the page are parsed and laid out with the stylesheet), so a reload never shows the list jump. The app
      // centres it the same way later (revealCurrent), which lands on the same spot.
      const REVEAL = `<script>(()=>{const n=document.querySelector('#side .side-nav'),c=n&&n.querySelector('a[aria-current="page"]');if(!c)return;const b=n.getBoundingClientRect(),r=c.getBoundingClientRect();n.scrollTop+=r.top-b.top-n.clientHeight/2+r.height/2})()</script>`
      // The first cards' pictures are what a visitor sees first: they don't wait their turn. (Only
      // the ones for the scheme showing, which the HTML can't know.)
      const FIRST = `<script>for(const i of [...document.querySelectorAll('#view .card-frame .shot-'+(document.documentElement.dataset.theme==='dark'?'dark':'light'))].slice(0,2)){i.fetchPriority='high';i.loading='eager'}</script>`
      const routes = ['/', ...KINDS.map((k) => `/browse/${k.id}/`), ...catalog.map((c) => `/c/${c.slug}/`), ...[...catalog.map((c) => c.slug), ...variants].map((s) => `/preview/${s}/`), '/installation/', '/ai/', ...FW_PAGES.map((f) => `/${f}/`), '/compare/', ...RIVALS.map((r) => `/compare/${r.slug}/`), ...DOC_PAGES.map((p) => `/${p}/`), '/guides/', ...GUIDES.map((g) => `/guides/${g.slug}/`), ...UTILS.map((u) => `/utilities/${u.slug}/`), ...(PRO ? ['/pricing/'] : [])]
      // Last changed, where Git knows (pnpm site-data): the components.
      const lastmod: Record<string, string> = existsSync(here('data/lastmod.json')) ? JSON.parse(readFileSync(here('data/lastmod.json'), 'utf8')) : {}
      const shared: SeoPage[] = []
      const modifiedOf = (path: string) => { const c = /^\/c\/([\w-]+)\/$/.exec(plainPath(path)); return c ? (lastmod[c[1]] as string | undefined) : undefined }
      // The ⌘K palette's index of every page that isn't a component (components come from the
      // catalogue the app already has): its heading, summary, sidebar group and sections (h2 with
      // an id), each with a snippet and a little text to match on. Fetched on first open.
      const sideHtml = sidebar(catalog as never, parse('/'))
      const groupOf = new Map<string, string>()
      for (let g = '', rest = sideHtml; ; ) {
        const m = /<p class="side-heading">([^<]*)<\/p>|href="(\/[^"#]*)"/.exec(rest)
        if (!m) break
        if (m[1]) g = m[1]
        else if (!groupOf.has(m[2])) groupOf.set(m[2], g)
        rest = rest.slice(m.index + m[0].length)
      }
      const plain = (h: string) => h.replace(/<(script|style|pre|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim()
      const index: { u: string; t: string; d: string; g: string; x: string; s: { id: string; t: string; d: string; x: string }[] }[] = []
      const indexPage = (path: string, description: string, html: string) => {
        if (path.startsWith('/preview/') || path.startsWith('/c/') || path === '/404/') return
        const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)
        // A utility's heading names it once per framework (useX, injectX, createX): the first will do.
        const title = !h1 ? path : path.startsWith('/utilities/') && path !== '/utilities/' ? plain(h1[1]).split(' ')[0] : plain(h1[1])
        const parts = html.split(/(?=<h2\b)/)
        const sections = parts.slice(1).flatMap((part) => {
          const h = /^<h2[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/.exec(part)
          if (!h) return []
          const body = plain(part.slice(h[0].length))
          return [{ id: h[1], t: plain(h[2]), d: body.slice(0, 160), x: body.slice(0, 900) }]
        })
        const group = path.startsWith('/utilities/') && path !== '/utilities/' ? 'Utilities' : path.startsWith('/compare/') ? 'Compare' : path.startsWith('/guides/') ? 'Guides' : path.startsWith('/browse/') ? 'Browse' : FW_PAGES.some((f) => path === `/${f}/`) ? 'Frameworks' : path === '/' ? 'Home' : groupOf.get(path) || 'Docs'
        index.push({ u: path, t: title, d: description, g: group, x: plain(parts[0]).slice(0, 600), s: sections })
      }
      // The text behind the Code tabs.
      for (const fw of Object.keys(EXT)) {
        mkdirSync(join(out, 'code', fw), { recursive: true })
        for (const c of catalog) writeFileSync(join(out, 'code', fw, `${c.slug}.json`), JSON.stringify(codeOf(fw, c)))
      }
      // Each page's own stylesheet, in one folder named after what is in them (page-css.ts).
      const link = /<link rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/.exec(shell)!
      const own = pageCss(readFileSync(join(out, link[1]), 'utf8'))
      const src = (...names: string[]) => names.reduce((w, n) => wordsOf(readFileSync(here(`src/${n}.ts`), 'utf8'), w), new Set<string>())
      const everywhere = src('app', 'icons', 'sponsors', 'palette', 'theme-panel', 'site-sound', 'fit', 'anatomy', 'not-found', 'catalog')
      const EXTRA: Record<string, string[]> = { detail: ['customize', 'live'], preview: ['customize', 'live'], browse: ['render', 'hero-picks'], utilities: ['utilities'], util: ['utilities'], sound: ['sound-demo'], polish: ['polish-demo'], 'port-skill': ['skill-demos'], 'css-skill': ['skill-demos'], 'theme-studio': ['studio'], agents: ['agents-demo'], 'getting-started': ['getting-started'], 'map-functions': ['own-demos'], 'scene-functions': ['own-demos'] }
      const sheets = new Map<string, string>()
      const sheet = (route: Route, path: string, body: string, side: string) => {
        const key = sheetName(path)
        if (sheets.has(key)) return
        const words = namesOf(shell, namesOf(side, namesOf(body, new Set(everywhere))))
        for (const w of src(...(EXTRA[route.page] ?? []))) words.add(w)
        const ids = [...body.matchAll(/data-(?:preview|demo)="([\w-]+)"/g)].map((m) => m[1])
        if (route.page === 'detail' || route.page === 'preview') { const slug = route.slug.split('--')[0]; ids.push(slug, ...(docs[slug]?.demos ?? []).map((v: any) => v.id))
          // Its anatomy drawings, fetched when they come near.
          for (const f of readdirSync(here('public/anatomy'))) if (f.endsWith('.svg') && (f === `${slug}.svg` || f.startsWith(`${slug}-`))) namesOf(readFileSync(here(`public/anatomy/${f}`), 'utf8'), words)
        }
        // A page can't ask for a demo that no framework has: it would say "No example yet".
        for (const id of ids) if (!Object.keys(EXT).some((fw) => examples(fw, id.split('--')[0]).some(([name]) => name === id))) throw new Error(`${path} shows the demo "${id}", which doesn't exist. Demos outside the catalogue go in PAGE_DEMOS (vite.config.ts).`)
        if (route.page === 'agents') ids.push('rating-summary')
        if (route.page === 'theme-studio') ids.push(...Object.values(STUDIO_VIEWS).flat())
        const owners = new Set<string>()
        // The box a demo is drawn in: app.ts names it, and a page without demos has none.
        if (!ids.length && !EXTRA[route.page]) words.delete('frame')
        for (const id of ids) { const d = demos!.demo(id); d.words.forEach((w) => words.add(w)); d.owners.forEach((o) => owners.add(o)) }
        sheets.set(key, own(words, [...owners]))
      }
      const bodyOf = (route: Route) => page(catalog as never, route, route.page === 'detail' ? docs[route.slug] : route.page === 'for' ? docs['rating-summary'] : undefined)
      for (const path of [...routes.filter((r) => !r.startsWith('/preview/')), '/404/']) { const route = parse(path); sheet(route, path, await bodyOf(route), sidebar(catalog as never, route)) }
      const cssDir = `/assets/css-${createHash('sha256').update([...sheets].flat().join()).digest('hex').slice(0, 10)}/`
      mkdirSync(join(out, cssDir), { recursive: true })
      for (const [key, css] of sheets) writeFileSync(join(out, cssDir, `${key}.css`), css)
      // A module fetched later lists the whole stylesheet among what it needs (it came with the
      // first script): it is replaced by that script, which is already here.
      const entry = /<script type="module"[^>]*src="\/(assets\/index-[^"]+\.js)"/.exec(shell)![1]
      for (const f of readdirSync(join(out, 'assets'))) if (f.endsWith('.js')) {
        const js = readFileSync(join(out, 'assets', f), 'utf8')
        if (js.includes(link[1].slice(1))) writeFileSync(join(out, 'assets', f), js.replaceAll(link[1].slice(1), entry))
      }
      const uiSdk = (JSON.parse(execFileSync(process.execPath, [here('ui-sdk-style.mjs')], { encoding: 'utf8' })) as { id: string; css: string }[]).map((x) => `<style id="${x.id}">${x.css}</style>`).join('')
      if (!uiSdk.includes('ui-sdk-web-1') || !uiSdk.includes('ui-sdk-hidden')) throw new Error('ui-sdk-style.mjs: UI SDK writes its styles some other way now')
      const write = async (path: string, file: string) => {
        const route = parse(path)
        const m = await meta(catalog as never, route)
        const seo = file === '404.html' ? null : seoPage(catalog as never, route, path, m)
        if (seo) shared.push(seo)
        // The share picture scripts/og.mjs drew for this page, or the site's own.
        const image = seo ? (existsSync(here(`public/og/${seo.id}.jpg`)) ? `/og/${seo.id}.jpg` : existsSync(here('public/og/home.jpg')) ? '/og/home.jpg' : null) : null
        const head = seo
          ? seoHead({ site: SITE, repo: REPO, page: seo, route, catalog: catalog as never, doc: route.page === 'detail' ? docs[route.slug] : undefined, image, modified: modifiedOf(path), markdown: route.page === 'detail' && !!docs[route.slug] })
          : '<meta name="robots" content="noindex">'
        const body = await bodyOf(route)
        indexPage(path, m.description, body)
        const html = shell
          .replace('<meta charset="utf-8">', () => `<meta charset="utf-8">\n${uiSdk}`)
          .replace(link[0], () => `<link rel="stylesheet" href="${cssDir}${sheetName(path)}.css" data-page-css="${link[1]}">`)
          .replace('<meta name="twitter:card" content="summary_large_image">', () => `<meta name="twitter:card" content="summary_large_image">\n${head}`)
          .replace('<title>uispace</title>', () => `<title>${esc(m.title)}</title>`)
          .replace('<meta name="description" content="">', () => `<meta name="description" content="${esc(m.description)}">`)
          .replace('<link rel="canonical" href="">', () => `<link rel="canonical" href="${SITE}${path}">`)
          .replace('<meta property="og:title" content="">', () => `<meta property="og:title" content="${esc(m.title)}">`)
          .replace('<meta property="og:description" content="">', () => `<meta property="og:description" content="${esc(m.description)}">`)
          .replace('<aside class="side" id="side"></aside>', () => `<aside class="side" id="side">${sidebar(catalog as never, route)}</aside>`)
          .replace('<main class="main" id="view" data-route=""></main>', () => `<main class="main" id="view" data-route="${path}">${body}</main>${REVEAL}${route.page === 'browse' ? FIRST : ''}`)
          .replace('<body>', () => `<body data-page="${route.page}">`)
        const target = join(out, file)
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, html)
      }
      for (const path of routes) await write(path, path === '/' ? 'index.html' : `${path.slice(1)}index.html`)
      await write('/404/', '404.html')
      // Each component's head in each framework, for the Worker (fw-pages.ts): /vue/kanban/ is the
      // /c/ page with this in place of its title. Page templates and scenes are the same page in
      // every framework to someone searching, so theirs name the /c/ page as the one to list.
      const ownPage = (c: { kind: string }) => !['template', 'three', 'webgl'].includes(c.kind)
      mkdirSync(join(out, '_fw'), { recursive: true })
      for (const c of catalog) {
        const heads: Record<string, string> = {}
        for (const fw of Object.keys(EXT)) {
          const path = pathIn(`/c/${c.slug}/`, fw)
          const route = parse(path)
          const m = await meta(catalog as never, route)
          const image = existsSync(here(`public/og/${c.slug}.jpg`)) ? `/og/${c.slug}.jpg` : '/og/home.jpg'
          heads[fw] = [
            `<title>${esc(m.title)}</title>`,
            `<meta name="description" content="${esc(m.description)}">`,
            `<link rel="canonical" href="${SITE}${ownPage(c) ? path : `/c/${c.slug}/`}">`,
            `<meta property="og:title" content="${esc(m.title)}">`,
            `<meta property="og:description" content="${esc(m.description)}">`,
            '<meta property="og:type" content="website">',
            '<meta name="twitter:card" content="summary_large_image">',
            seoHead({ site: SITE, repo: REPO, page: seoPage(catalog as never, route, path, m)!, route, catalog: catalog as never, doc: docs[c.slug], image, modified: modifiedOf(path) }),
          ].join('\n')
        }
        writeFileSync(join(out, '_fw', `${c.slug}.json`), JSON.stringify(heads))
      }
      writeFileSync(join(out, 'search.json'), JSON.stringify(index))
      // Markdown for every component (Copy Markdown, and for AI tools), plus an llms.txt index.
      for (const c of catalog) if (docs[c.slug]) writeFileSync(join(out, 'c', c.slug, 'index.md'), docs[c.slug].markdown)
      writeFileSync(join(out, 'llms.txt'), `# uispace\n\n> Every component, every framework: ${PRO ? 'primitives, UI components, blocks, charts, page templates, Three.js shaders and WebGL' : 'primitives, UI components, blocks, charts and page templates'} for React, Vue, Svelte, Solid, Angular and Web Components.\n\nEvery component's page in one file: ${SITE}/llms-full.txt\n\n## Install\n\nuispace is a shadcn registry. React: add \`"registries": { "@uispace": "${SITE}/r/{name}.json" }\` to components.json, then \`npx shadcn@latest add @uispace/<slug>\`. Vue: the same with \`${SITE}/r/shadcn-vue/{name}.json\` and \`npx shadcn-vue@latest add @uispace/<slug>\`. Svelte: \`npx shadcn-svelte@latest add ${SITE}/r/shadcn-svelte/<slug>.json\`. Each item installs its packages and the theme (\`@import "@uispace/theme"\`).\n\n## Agent skill\n\nA skill that teaches coding agents to find, add and restyle uispace components: ${SITE}/skill/SKILL.md\n\n## Agents\n\nAn interface built with uispace can be read and operated by an AI agent: \`createAgent\` from \`@uispace/<framework>/agent\` lists UI SDK primitives and uispace components in one snapshot, with \`act\` and \`query\`, the marks \`data-agent-confirm\`, \`data-agent-secret\` and \`data-agent-hidden\`, and \`registerTools\` for WebMCP. Docs: ${SITE}/agents/ and ${SITE}/skill/references/agent-ready.md. \`@uispace/core\` also ships these docs for its own version in \`node_modules/@uispace/core/docs/\` (\`llms.txt\`, \`components.md\`, \`agents.md\`).\n\n## Utilities\n\nReactive helpers in every framework's package (\`useX\` in React, Vue, Svelte and Solid, \`injectX\` in Angular, \`createX\` from \`@uispace/core/utils\`): MagicKeys, Hotkey, Pointer, Idle, ElementSize, Intersection, Scroll, MediaQuery, Breakpoints, Spring, ReducedMotion, Inertia, Parallax, Clipboard, LocalStorage, SessionStorage, Dark, Now, TimeAgo, FocusTrap. Docs: ${SITE}/utilities/\n\n## Components\n\n${catalog.map((c) => `- [${c.title}](${SITE}/c/${c.slug}/index.md): ${c.description}`).join('\n')}\n`)
      buildRegistry(catalog, docs, out, SITE)
      const urls = routes.filter((r) => !r.startsWith('/preview/'))
      // One sitemap for the site's own pages and one per framework, so Search Console says how each does.
      const sitemap = (name: string, list: string[]) => writeFileSync(join(out, name), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.map((u) => `  <url><loc>${SITE}${u}</loc>${modifiedOf(u) ? `<lastmod>${modifiedOf(u)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`)
      const maps: [string, string[]][] = [['sitemap-pages.xml', urls], ...FW_PAGES.map((f) => [`sitemap-${f}.xml`, catalog.filter(ownPage).map((c) => `/${f}/${c.slug}/`)] as [string, string[]])]
      for (const [name, list] of maps) sitemap(name, list)
      writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${maps.map(([name]) => `  <sitemap><loc>${SITE}/${name}</loc></sitemap>`).join('\n')}\n</sitemapindex>\n`)
      // The pages scripts/og.mjs draws a share picture for.
      writeFileSync(join(out, 'og-pages.json'), JSON.stringify(shared))
      // Every component's Markdown in one file, for a model that wants the whole library at once.
      const full = catalog.filter((c) => docs[c.slug]?.markdown)
      writeFileSync(join(out, 'llms-full.txt'), `# uispace\n\n> Every component's page as Markdown, in one file: ${full.length} components for React, Vue, Svelte, Solid, Angular and Web Components. The index is ${SITE}/llms.txt; one page is ${SITE}/c/<slug>/index.md.\n\n${full.map((c) => `${docs[c.slug].markdown.trim()}\n\nSource: ${SITE}/c/${c.slug}/\n`).join('\n---\n\n')}`)
      // The agent skill: its SKILL.md, and the same file zipped as uispace.skill for the Claude apps.
      const skillMd = readFileSync(here('../../skills/uispace/SKILL.md'))
      mkdirSync(join(out, 'skill'), { recursive: true })
      writeFileSync(join(out, 'skill', 'SKILL.md'), skillMd)
      // Its references ride along: served beside it, and inside the zip.
      const refs = readdirSync(here('../../skills/uispace/references')).filter((f) => f.endsWith('.md')).map((f) => [f, readFileSync(here(`../../skills/uispace/references/${f}`))] as [string, Buffer])
      mkdirSync(join(out, 'skill', 'references'), { recursive: true })
      for (const [f, data] of refs) writeFileSync(join(out, 'skill', 'references', f), data)
      writeFileSync(join(out, 'skill', 'uispace.skill'), zip([['uispace/SKILL.md', skillMd], ...refs.map(([f, data]) => [`uispace/references/${f}`, data] as [string, Buffer])]))
      // The skills that come with scripts: every file served as it is, and all of a skill zipped.
      for (const name of ['uispace-polish', 'uispace-port', 'uispace-css']) {
        const dir = here(`../../skills/${name}`)
        const files = ['SKILL.md', ...['references', 'scripts'].filter((d) => existsSync(join(dir, d))).flatMap((d) => readdirSync(join(dir, d)).map((f) => `${d}/${f}`))]
        for (const f of files) { mkdirSync(dirname(join(out, 'skill', name, f)), { recursive: true }); writeFileSync(join(out, 'skill', name, f), readFileSync(join(dir, f))) }
        writeFileSync(join(out, 'skill', `${name}.skill`), zip(files.map((f) => [`${name}/${f}`, readFileSync(join(dir, f))] as [string, Buffer])))
      }
      // Search and answer engines are welcome, by name, so a crawler that looks for its own rule
      // finds one. /preview/ holds the bare demos the pages frame, which aren't pages to land on.
      const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User']
      writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /preview/\n\n${AI.map((a) => `User-agent: ${a}`).join('\n')}\nAllow: /\nDisallow: /preview/\n\nSitemap: ${SITE}/sitemap.xml\n\n# For language models: ${SITE}/llms.txt (index) and ${SITE}/llms-full.txt (every component)\n`)
    },
  }
}

// Without Pro on the site, the Pro scenes and the templates built on them must not ship in its
// bundle either: the playground's demo globs reach every demo, so their files load as empty stubs,
// and nothing then imports @uispace/pro or three.
async function withoutPro(): Promise<Plugin> {
  const templates = (await import('../../registry/templates.mjs')).default as { slug: string; sections: [string, unknown, { backdrop?: string }?][] }[]
  const pro = new Set(readdirSync(here('../../registry/pro')))
  const hidden = new Set([...pro, ...templates.filter((t) => t.sections.some(([, , o]) => o?.backdrop && pro.has(o.backdrop))).map((t) => t.slug)])
  const demo = /\/(?:animated\/(?:react|vue|svelte|solid|angular|web|template-content)|generated-templates\/[a-z]+)\/([a-z0-9-]+?)(?:--[a-z0-9-]+)?\.(tsx|vue|svelte|ts)(\?.*)?$/
  return {
    name: 'uispace-site-without-pro',
    enforce: 'pre',
    load(id) {
      if (/@uispace\/pro\/styles\.css$|packages\/pro\/.*\.css$/.test(id)) return ''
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
  plugins: [site(), pickData(here('../playground/src/animated/')), ...(PRO ? [] : [withoutPro()]), ...(playground.plugins ?? [])],
  build: {
    ...playground.build,
    outDir: here('dist'),
    emptyOutDir: true,
    sourcemap: !!process.env.SM,
    rollupOptions: { input: { index: here('index.html') } },
  },
})

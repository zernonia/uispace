// The recommended setup, checked: for every component, the theme as @uispace/theme/postcss leaves
// it for a project with that component alone, against the whole theme. The browser is asked for the
// look and place of every element with each (after opening what opens): they must be the same.
//
//   pnpm build && pnpm build:playground && pnpm check:picked [--only=kanban,tile-map] [--fw=vue] [--dark] [--width=390]
//   … --set=templates,scenes   the page templates (from the built site) and the Three.js and WebGL scenes
//
// Each component takes the next framework in turn; --fw=react,vue,… runs each one named.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, existsSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import postcss from 'postcss'
import puppeteer from 'puppeteer-core'
import { buildCatalog } from '../apps/site/catalog.mjs'

const REPO = new URL('..', import.meta.url).pathname, DIST = join(REPO, 'apps/playground/dist'), SITE = join(REPO, 'apps/site/dist')
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1]
const only = arg('only')?.split(','), dark = process.argv.includes('--dark'), width = Number(arg('width') ?? 1280)
const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web'], EXT = { react: 'tsx', solid: 'tsx', vue: 'vue', svelte: 'svelte', angular: 'ts', web: 'ts' }
const plugin = createRequire(import.meta.url)('../packages/theme/postcss.cjs')
const THEME = join(REPO, 'packages/theme/dist/index.css'), full = readFileSync(THEME, 'utf8'), parsed = postcss.parse(full, { from: THEME })

// A project as `shadcn add` leaves it: the component, the files it imports, and its demo.
const HOME = mkdtempSync(join(tmpdir(), 'uispace-picked-'))
mkdirSync(join(HOME, 'node_modules/@uispace'), { recursive: true })
for (const p of ['core', 'maps', 'scenes', 'web']) symlinkSync(join(REPO, 'packages', p), join(HOME, 'node_modules/@uispace', p))
mkdirSync(join(HOME, 'node_modules/@ui-sdk'))
for (const f of ['core', ...FWS]) {
  const at = [join(REPO, 'apps/playground/node_modules/@ui-sdk', f), join(REPO, 'packages', f, 'node_modules/@ui-sdk', f), join(REPO, 'packages/theme/node_modules/@ui-sdk', f)].find(existsSync)
  if (!at) throw new Error(`@ui-sdk/${f} is not installed`)
  symlinkSync(at, join(HOME, 'node_modules/@ui-sdk', f))
}
process.chdir(HOME)
let count = 0
/** @param demo The demo's own file counts too: it lays the component out. */
async function picked(slugs, fw, demo = true, template = false) {
  const dir = join(HOME, `src-${count++}`), GEN = join(REPO, 'registry/generated', fw)
  mkdirSync(dir)
  const take = (name) => {
    const file = join(GEN, name)
    if (existsSync(join(dir, name)) || !existsSync(file)) return
    cpSync(file, join(dir, name))
    for (const [, id] of readFileSync(file, 'utf8').matchAll(/from ["']\.\/([^"']+)["']/g)) for (const n of [id, `${id}.${EXT[fw]}`, `${id}.ts`]) take(n)
  }
  // A template is installed from the registry: its page, its blocks, and what those use.
  const json = (slug) => JSON.parse(readFileSync(join(SITE, 'r', fw, `${slug}.json`), 'utf8')), got = new Set()
  const install = (slug) => {
    if (got.has(slug)) return
    got.add(slug)
    const item = json(slug)
    for (const f of item.files) { const to = join(dir, f.path); mkdirSync(join(to, '..'), { recursive: true }); writeFileSync(to, f.content) }
    for (const u of [...(item.uses ?? []), ...(item.blocks ?? [])]) install(u)
  }
  if (template) slugs.forEach(install)
  for (const slug of slugs) take(`${slug}.${EXT[fw]}`)
  // A primitive isn't copied: it is imported from UI SDK.
  if (!template) for (const slug of slugs) if (!existsSync(join(GEN, `${slug}.${EXT[fw]}`))) writeFileSync(join(dir, `use-${slug}.${EXT[fw]}`), `import * as P from '@ui-sdk/${fw}/${slug}'`)
  for (const slug of slugs) for (const from of demo ? ['animated', 'components'] : []) {
    const file = join(REPO, 'apps/playground/src', from, fw, `${slug}.${EXT[fw]}`)
    if (!existsSync(file)) continue
    cpSync(file, join(dir, `demo-${from}.${EXT[fw]}`))
    for (const [, id] of readFileSync(file, 'utf8').matchAll(/registry\/generated\/\w+\/([\w.-]+)["']/g)) for (const n of [id, `${id}.${EXT[fw]}`]) take(n)
  }
  const r = await postcss([plugin()]).process(parsed.clone(), { from: join(HOME, 'app.css') })
  rmSync(dir, { recursive: true })
  const warned = r.warnings().map(String)
  if (warned.length) throw new Error(warned[0])
  return r.css
}

// --sizes: what a few projects download, for the Installation page.
if (process.argv.includes('--sizes')) {
  const { gzipSync } = await import('node:zlib'), { transform } = await import('esbuild')
  const kb = async (css) => +(gzipSync((await transform(css, { loader: 'css', minify: true })).code).length / 1024).toFixed(1)
  const SETS = [
    ['One button', ['button']],
    ['A form', ['button', 'input', 'select', 'checkbox', 'switch', 'field', 'textarea']],
    ['A landing page', ['navbar', 'hero-product', 'logos-marquee', 'features-bento', 'pricing-toggle', 'testimonials-grid', 'faq-split', 'footer-columns']],
    ['A dashboard', ['sidebar', 'stat-card', 'area-chart', 'bar-chart', 'data-table', 'activity-feed', 'command', 'dialog', 'select', 'button', 'tabs', 'toaster']],
  ]
  const sets = []
  for (const [name, slugs] of SETS) sets.push({ name, slugs, gzip: await kb(await picked(slugs, 'react', false)) })
  const out = { full: await kb(full), sets }
  writeFileSync(join(REPO, 'apps/site/data/picked.json'), `${JSON.stringify(out, null, 2)}\n`)
  console.log(out.full, 'kB in full;', sets.map((s) => `${s.name}: ${s.gzip}`).join(', '))
  process.chdir(REPO)
  rmSync(HOME, { recursive: true, force: true })
  process.exit(0)
}

const SET = (arg('set') ?? 'components').split(',')
const kindsOf = { templates: ['template'], scenes: ['three', 'webgl'] }, RARE = Object.values(kindsOf).flat()
const TYPE = { js: 'text/javascript', css: 'text/css', html: 'text/html', svg: 'image/svg+xml', json: 'application/json', woff2: 'font/woff2', mjs: 'text/javascript', pdf: 'application/pdf' }
const serve = (DIST) => createServer((q, r) => {
  try { let f = join(DIST, decodeURI(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; const b = readFileSync(f); r.setHeader('content-type', TYPE[f.split('.').pop()] ?? 'application/octet-stream'); r.end(b) } catch { r.statusCode = 404; r.end() }
}).listen(0)
const server = serve(DIST), site = serve(SITE)
const url = `http://localhost:${server.address().port}`, siteUrl = `http://localhost:${site.address().port}`
const jobs = (await buildCatalog()).filter((c) => !c.pro && SET.some((s) => (kindsOf[s] ? kindsOf[s].includes(c.kind) : !RARE.includes(c.kind))) && (!only || only.includes(c.slug)))
  .flatMap((c, i) => (arg('fw')?.split(',') ?? [FWS[(i + (dark ? 1 : 0)) % 6]]).map((fw) => [c.slug, fw, c.kind === 'template']))
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const compare = (page, mine) => page.evaluate((a, z) => {
  let A = document.getElementById('picked'), B = document.getElementById('whole')
  if (!A) {
    A = Object.assign(document.createElement('style'), { id: 'picked', textContent: a })
    B = Object.assign(document.createElement('style'), { id: 'whole', textContent: z })
    for (const l of document.querySelectorAll('link[rel=stylesheet]')) l.disabled = true
    document.head.append(A, B, Object.assign(document.createElement('style'), { textContent: 'header.top,body:has(.frame [data-template]) :not(:has([data-template]),[data-template],[data-template] *){display:none!important}*,*::before,*::after{transition:none!important}' }))
  }
  const PROPS = 'display position top left z-index flex-direction flex-wrap align-items justify-content gap grid-template-columns padding-top padding-left padding-right border-top-width border-top-color border-top-left-radius background-color background-image box-shadow color opacity visibility overflow-x font-size font-weight line-height letter-spacing text-align text-transform text-decoration-line white-space list-style-type cursor pointer-events outline-style transform translate scale rotate fill stroke animation-name animation-duration clip-path mask-image filter content'.split(' ')
  // The test page's own header is no part of a project.
  const all = [...document.querySelectorAll('body [data-us], body [data-us] *, body [data-slot], body [data-slot] *')].filter((e) => !e.closest('header.top') && (!document.querySelector('.frame [data-template]') || e.closest('.frame')))
  const read = () => all.map((e) => [null, '::before', '::after'].map((k) => {
    const s = getComputedStyle(e, k)
    if (k && s.content === 'none') return ''
    const r = e.getBoundingClientRect()
    return PROPS.map((p) => s.getPropertyValue(p)).concat(k ? [] : [r.left, r.top, r.width, r.height].map(Math.round).join()).join('~')
  }))
  B.media = 'not all'; A.media = ''
  const x = read()
  A.media = 'not all'; B.media = ''
  const y = read(), out = []
  all.forEach((e, i) => x[i].forEach((v, k) => {
    if (v === y[i][k]) return
    const p = v.split('~'), q = y[i][k].split('~'), at = p.findIndex((t, j) => t !== q[j])
    out.push(`${e.tagName.toLowerCase()}[${e.dataset.slot ?? e.className}] ${PROPS[at] ?? 'place'}: ${p[at]} → ${q[at]}`)
  }))
  return [all.length, out]
}, mine, full)

let checked = 0, elements = 0, wrong = 0
const unread = []
const work = async () => {
  for (let job; (job = jobs.shift()); ) {
    const [slug, fw, template] = job
    const page = await browser.newPage()
    try {
      await page.setViewport({ width, height: 900 })
      await page.setRequestInterception(true)
      page.on('request', (r) => (r.url().startsWith('http://localhost:') || /^(data|blob):/.test(r.url()) ? r.continue() : r.abort()))
      if (dark) await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }])
      await page.goto(template ? `${siteUrl}/preview/${slug}/?fw=${fw}` : `${url}/components.html?fw=${fw}&theme=${dark ? 'dark' : 'light'}&c=${slug}`, { waitUntil: 'domcontentloaded', timeout: 30_000 })
      await page.waitForSelector(template ? '.frame [data-template]' : 'body[data-ready]', { timeout: 20_000 })
      await wait(template ? 2000 : 500)
      const mine = await picked([slug], fw, !template, template)
      const [n, out] = await compare(page, mine)
      if (!n) throw new Error('nothing on the page')
      elements += n
      const opens = await page.$$(':is(.demo, .frame) :is([aria-haspopup], [aria-expanded=false])')
      for (const o of opens.slice(0, 2)) {
        try { await o.click() } catch { continue }
        await wait(250)
        out.push(...(await compare(page, mine))[1])
        await page.keyboard.press('Escape')
      }
      checked++
      if (out.length) { wrong++; console.log(`✗ ${slug} (${fw}): ${out.length}\n    ${[...new Set(out)].slice(0, 4).join('\n    ')}`) }
    } catch (e) { unread.push(`${slug} (${fw}): ${String(e.message).slice(0, 120)}`) }
    await page.close()
  }
}
await Promise.all([work(), work()])
await browser.close()
server.close()
site.close()
process.chdir(REPO)
rmSync(HOME, { recursive: true, force: true })
for (const u of unread) console.log('? not checked:', u)
console.log(`${checked} components, ${elements} elements, ${dark ? 'dark' : 'light'} at ${width}px: ${wrong ? `${wrong} differ` : 'the same with only what each needs'}`)
process.exit(wrong || unread.length ? 1 : 0)

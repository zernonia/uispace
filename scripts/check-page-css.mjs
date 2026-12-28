// Each page of the built site has a stylesheet of its own (apps/site/page-css.ts). This opens the
// pages, lets their demos mount (a different framework each time), opens what opens, and asks the
// browser for every element's look twice: with the page's stylesheet and with the whole one. They
// must be the same.
//
//   pnpm --filter site build && node scripts/check-page-css.mjs [--only=persona,styling] [--fw=vue] [--tabs=2]
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import puppeteer from 'puppeteer-core'

const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1] ?? d
const DIST = arg('dist', new URL('../apps/site/dist', import.meta.url).pathname)
const TYPE = { js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', html: 'text/html', json: 'application/json', webp: 'image/webp', woff2: 'font/woff2', jpg: 'image/jpeg', pdf: 'application/pdf', mjs: 'text/javascript' }
const server = createServer((q, r) => {
  let f = join(DIST, decodeURI(q.url.split('?')[0]))
  if (f.endsWith('/')) f += 'index.html'
  try { const b = readFileSync(f); r.setHeader('content-type', TYPE[f.split('.').pop()] ?? 'application/octet-stream'); r.end(b) } catch { r.statusCode = 404; r.end() }
}).listen(0)
const url = `http://localhost:${server.address().port}`
const only = arg('only')?.split(',')
const pages = [...readFileSync(join(DIST, 'sitemap-pages.xml'), 'utf8').matchAll(/<loc>https:\/\/uispace\.dev(\/[^<]*)<\/loc>/g)].map((m) => m[1]).filter((p) => !p.startsWith('/getting-started') && (!only || only.some((o) => p.split('/').includes(o))))
if (!pages.length) throw new Error('No page to check: is the site built, and does --only name a page?')
const FWS = arg('fw')?.split(',') ?? ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

/** What differs between the page's stylesheet and the whole one, as `selector property: page → whole`. */
const compare = (page, where = 'body, body *') => page.evaluate(async (where) => {
  const mine = document.querySelector('link[data-page-css]')
  const still = document.createElement('style')
  still.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.append(still)
  let whole = document.getElementById('whole-css')
  if (!whole) {
    // The fonts stay on throughout: swapped with the rest they would load again, and widths move.
    const css = await (await fetch(mine.dataset.pageCss)).text(), FACE = /@font-face\s*\{[^}]*\}/g
    whole = Object.assign(document.createElement('style'), { id: 'whole-css', media: 'not all', textContent: css.replace(FACE, '') })
    mine.after(whole)
    document.head.append(Object.assign(document.createElement('style'), { textContent: css.match(FACE).join('') }))
    await Promise.all([...document.fonts].map((f) => f.load().catch(() => {})))
    await document.fonts.ready
  }
  const els = [...document.querySelectorAll(where)].filter((e) => e.checkVisibility() && !(e instanceof SVGElement) || e.matches('svg, [class], [data-slot], [data-part]'))
  const names = 'display position top left z-index flex-direction flex-wrap flex-grow align-items justify-content gap grid-template-columns padding-top padding-left padding-right border-top-width border-top-color border-bottom-width border-left-width border-top-left-radius background-color background-image box-shadow color opacity visibility overflow-x font-family font-size font-weight line-height letter-spacing text-align text-transform text-decoration-line white-space list-style-type cursor pointer-events outline-style transform translate scale rotate fill stroke stroke-width animation-name animation-duration animation-delay clip-path mask-image filter user-select object-fit aspect-ratio min-width min-height max-width content'.split(' ')
  const box = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map(Math.round).join(' ') }
  const read = () => els.map((e) => [null, '::before', '::after'].map((at) => { const s = getComputedStyle(e, at); return at && s.content === 'none' ? '' : [...names.map((n) => s.getPropertyValue(n)), at ? '' : box(e)] }))
  const a = read()
  whole.removeAttribute('media')
  mine.media = 'not all'
  const b = read()
  mine.removeAttribute('media')
  whole.media = 'not all'
  still.remove()
  const out = []
  els.forEach((e, i) => a[i].forEach((s, k) => {
    const t = b[i][k]
    if (String(s) === String(t)) return
    const n = [...names, 'box'].findIndex((_, j) => s[j] !== t[j])
    out.push(`${e.tagName.toLowerCase()}${e.id ? `#${e.id}` : ''}${e.dataset.slot ? `[${e.dataset.slot}]` : ''}${e.className && typeof e.className === 'string' ? `.${e.className.split(' ')[0]}` : ''}${['', '::before', '::after'][k]} ${names[n] ?? 'box'}: ${s?.[n]} → ${t?.[n]}`)
  }))
  return out
}, where)

let bad = 0, done = 0
const queue = pages.map((p, i) => [p, FWS[i % FWS.length]])
const work = async () => {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })
  // Nothing from elsewhere (photos, analytics): it changes no style, and waiting for it is slow.
  await page.setRequestInterception(true)
  page.on('request', (r) => (/^(data|blob):/.test(r.url()) || r.url().startsWith(url) ? r.continue() : r.abort()))
  for (let job; (job = queue.shift()); ) {
    const [path, fw] = job
    const found = new Set(), began = Date.now()
    try {
      await page.goto(`${url}${path}?fw=${fw}`, { waitUntil: 'load', timeout: 60000 })
      await page.evaluate(async () => { document.documentElement.dataset.laid = ''; for (const e of document.querySelectorAll('[data-demo], [data-preview], [data-stage]')) { e.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 90)) } })
      await wait(1600)
      for (const d of await compare(page, done % 10 ? 'body > :not(.app), #view *' : undefined)) found.add(d)
      // What opens: popups, menus, panels. One at a time, with a real press.
      const doors = await page.$$('[data-stage] :is([aria-haspopup], [aria-expanded="false"])')
      for (const door of doors.slice(0, 3)) {
        try { await door.click(); await wait(350) } catch { continue }
        for (const d of await compare(page, '[data-stage] *, body > :not(.app, script, style), body > :not(.app) *')) found.add(d)
        await page.keyboard.press('Escape')
        await wait(120)
      }
      if (path === '/' || process.argv.includes('--palette')) {
        await page.keyboard.down('Control'); await page.keyboard.press('k'); await page.keyboard.up('Control')
        await wait(900)
        await page.keyboard.type('chart')
        await wait(500)
        for (const d of await compare(page)) found.add(d)
      }
    } catch (e) { found.add(`could not check: ${String(e).slice(0, 160)}`) }
    done++; if (process.argv.includes('--time')) console.log(path, Math.round((Date.now() - began) / 1000), 's')
    if (found.size) { bad++; console.log(`✗ ${path} (${fw}) ${found.size}\n    ${[...found].slice(0, Number(arg('show', 6))).join('\n    ')}`) }
    if (done % 50 === 0) console.log(`  … ${done} of ${pages.length}`)
  }
}
await Promise.all(Array.from({ length: Number(arg('tabs', 2)) }, work))
console.log(bad ? `${bad} of ${done} pages differ` : `${done} pages look the same as with the whole stylesheet`)
await browser.close()
process.exit(bad ? 1 : 0)

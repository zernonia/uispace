// Shared browser test harness: serves the built playground and drives real Chrome
// with real mouse input (pointer events matter: scripted .click() hides hover bugs).
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

export const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'wc']
const ROOT = fileURLToPath(new URL('../../apps/playground/dist/', import.meta.url))
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' }

export const wait = (ms) => new Promise((r) => setTimeout(r, ms))

export async function startBrowser() {
  const server = createServer(async (req, res) => {
    try {
      const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
      const file = join(ROOT, path.endsWith('/') ? `${path}index.html` : path)
      if (!file.startsWith(ROOT)) throw new Error('outside root')
      // Read first, so a missing file is a 404 rather than a 200 that then fails.
      const body = await readFile(file)
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
      res.end(body)
    } catch {
      if (!res.headersSent) res.writeHead(404)
      res.end()
    }
  })
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  const base = `http://127.0.0.1:${server.address().port}/`
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome',
    args: ['--no-sandbox'],
    // A page with every component on it can be busy for minutes on a slow machine (3 by default).
    protocolTimeout: 900_000,
  })
  const page = await browser.newPage()
  await page.setViewport({ width: 1340, height: 1000 })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  // GPU driver performance notes (a test reading a WebGL canvas back, MapLibre's heatmap reading
  // its density buffer) are not page errors.
  page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warn') && !/GL Driver Message|^performance warning: READ-usage buffer|Automatic fallback to software WebGL/.test(m.text())) errors.push(m.text()) })
  return {
    page,
    errors,
    url: (p) => base + p,
    async close() { await browser.close(); server.close() },
  }
}

export const center = (page, sel) =>
  page.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })

/** Real mouse drag: dx/dy over n steps, stepMs apart, optional hold before release. */
export async function drag(page, sel, dx, dy, { steps = 8, stepMs = 12, hold = 0 } = {}) {
  const [x, y] = await center(page, sel)
  await page.mouse.move(x, y)
  await page.mouse.down()
  for (let i = 1; i <= steps; i++) { await page.mouse.move(x + (dx * i) / steps, y + (dy * i) / steps); await wait(stepMs) }
  if (hold) await wait(hold)
  await page.mouse.up()
}

export const translateX = (page, sel) =>
  // anime.js writes either translateX(…) or translate(x, y).
  page.$eval(sel, (e) => Number(e.style.transform.match(/translate(?:X)?\(([-\d.]+)/)?.[1] ?? 0))
export const scaleOf = (page, sel, i = 0) =>
  page.$$eval(sel, (l, i) => Number(l[i]?.style.transform.match(/scale\(([\d.]+)/)?.[1] ?? 1), i)

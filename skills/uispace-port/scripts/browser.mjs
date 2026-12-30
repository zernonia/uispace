// One small surface over Playwright and Puppeteer, whichever the project has, and what keeps a run from saving anything.
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
const CHROMES = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'].filter((p) => p && existsSync(p))
export async function launch() {
  const require = createRequire(join(process.cwd(), 'package.json'))
  for (const lib of ['playwright', 'playwright-core', '@playwright/test', 'puppeteer', 'puppeteer-core']) {
    let mod
    try { mod = await import(pathToFileURL(require.resolve(lib)).href) } catch { continue }
    const isPw = lib.includes('playwright'), api = isPw ? (mod.chromium ?? mod.default?.chromium) : (mod.default?.launch ? mod.default : mod)
    for (const executablePath of [...(lib.endsWith('-core') ? [] : [undefined]), ...CHROMES]) {
      try { return { isPw, browser: await api.launch({ headless: true, executablePath, args: process.getuid?.() === 0 ? ['--no-sandbox'] : [] }) } } catch { /* the next one */ }
    }
  }
  console.error('No browser. Run `npm i -D playwright-core` (it uses your Chrome), or set CHROME_PATH.'); process.exit(1)
}
export async function open({ isPw, browser }, { width, height, origin }) {
  const ctx = isPw ? await browser.newContext({ viewport: { width, height } }) : await browser.createBrowserContext()
  // A Copy button may copy.
  if (origin) await (isPw ? ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin }) : ctx.overridePermissions(origin, ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write'])).catch(() => {})
  const page = await ctx.newPage(); if (!isPw) await page.setViewport({ width, height })
  const cdp = isPw ? await ctx.newCDPSession(page) : await page.createCDPSession()
  // A service worker and a second window send requests of their own, which nobody could stop. So the first is passed by,
  // and the second is an empty stand-in that counts as something done.
  await cdp.send('Network.enable'); await cdp.send('Network.setBypassServiceWorker', { bypass: true })
  const alone = () => { window.open = () => { if (window.__w) window.__w.changes++; const none = () => {}; return { closed: false, opener: null, location: { href: '', assign: none, replace: none }, document: { write: none, close: none, body: null }, focus: none, blur: none, print: none, close: none, postMessage: none, addEventListener: none } } }
  await (isPw ? page.addInitScript(alone) : page.evaluateOnNewDocument(alone)); page.on('popup', (p) => p?.close().catch(() => {}))
  return { page, cdp, still: await calm(cdp), close: () => ctx.close().catch(() => {}) }
}
/** Waits until a page has stopped asking for things. `load` isn't enough: a development server can start an app seconds later.
 * Call it before going anywhere. A request older than four seconds is a stream or a poll, and isn't waited for. */
export async function calm(cdp) {
  const busy = new Map(); let last = Date.now(); await cdp.send('Network.enable')
  cdp.on('Network.requestWillBeSent', (e) => { if (e.type !== 'EventSource') busy.set(e.requestId, Date.now()); last = Date.now() })
  for (const k of ['Network.loadingFinished', 'Network.loadingFailed']) cdp.on(k, (e) => { busy.delete(e.requestId); last = Date.now() })
  return async (quiet = 900, most = 15000) => { const t = Date.now(); await new Promise((r) => setTimeout(r, 300)); while (Date.now() - t < most && ([...busy.values()].some((at) => Date.now() - at < 4000) || Date.now() - last < quiet)) await new Promise((r) => setTimeout(r, 60)) }
}
/** Does a request only read? A GET does, and so does a GraphQL query, though it travels as a POST. `allow`: paths the person says only read. */
export function reads({ method, url, postData }, allow = []) {
  if (/^(GET|HEAD|OPTIONS)$/.test(method) || allow.some((p) => new URL(url).pathname.startsWith(p))) return true
  try { const all = [JSON.parse(postData)].flat(); return all.length > 0 && all.every(({ query: q }) => typeof q === 'string' && /^\s*(query\b|fragment\b|\{)/.test(q) && !/\b(mutation|subscription)\b/.test(q.replace(/#.*|"(\\.|[^"\\])*"/g, ''))) } catch { return false }
}
export const named = ({ method, url }) => `${method} ${new URL(url).pathname}`
/** What was stopped, for the report. */
export const told = (stops) => [...stops].map(([k, n]) => `${k}${n > 1 ? ` (${n} times)` : ''}`).join(', ')
export const wait = (ms) => new Promise((r) => setTimeout(r, ms))

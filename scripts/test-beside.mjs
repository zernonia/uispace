// pnpm test:beside: puts uispace on a page with each popular component library (tests/beside) and
// measures both sides in Chrome. Results go to apps/site/data/beside.json, the table on the CSS
// frameworks page. Run it after a change to the theme's layers or its reset rule, and before a release.
//
//   pnpm test:beside                   every library (needs `pnpm build` first; installs ~2 GB)
//   pnpm test:beside --only mui,quasar
//   pnpm test:beside --dir ../beside   where the project is built (kept), else $TMPDIR/uispace-beside
//   pnpm test:beside --no-write
//
// For each library: is it exactly as it is without uispace (every computed style)? Does uispace look
// as it does alone, with the library set up its own usual way, its CSS before ours and after? Does a
// uispace popup inside the library's dialog open on top, take typing and a choice, and does Escape
// close it and not the dialog? `--why` prints what differs. The uispace side is React throughout:
// CSS and overlays don't depend on the framework it is mounted with.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const opt = (n) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? null : process.argv[i + 1] }
const DIR = resolve(opt('dir') ?? join(tmpdir(), 'uispace-beside'))
const only = opt('only')?.split(',')
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', maxBuffer: 1e9 })
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

/** id, name, frameworks, npm package. */
export const LIBS = [
  ['mui', 'MUI', ['react'], '@mui/material'], ['antd', 'Ant Design', ['react'], 'antd'], ['mantine', 'Mantine', ['react'], '@mantine/core'],
  ['chakra', 'Chakra UI', ['react'], '@chakra-ui/react'], ['heroui', 'HeroUI', ['react'], '@heroui/react'], ['radixthemes', 'Radix Themes', ['react'], '@radix-ui/themes'],
  ['fluent', 'Fluent UI', ['react'], '@fluentui/react-components'], ['carbon', 'Carbon', ['react'], '@carbon/react'],
  ['baseui', 'Base UI', ['react'], '@base-ui/react'], ['reactaria', 'React Aria', ['react'], 'react-aria-components'], ['ark', 'Ark UI', ['react', 'vue', 'svelte', 'solid'], '@ark-ui/react'],
  ['vuetify', 'Vuetify', ['vue'], 'vuetify'], ['elementplus', 'Element Plus', ['vue'], 'element-plus'], ['primevue', 'PrimeVue', ['vue'], 'primevue'],
  ['naive', 'Naive UI', ['vue'], 'naive-ui'], ['quasar', 'Quasar', ['vue'], 'quasar'], ['antdvue', 'Ant Design Vue', ['vue'], 'ant-design-vue'], ['reka', 'Reka UI', ['vue'], 'reka-ui'],
  ['bits', 'Bits UI', ['svelte'], 'bits-ui'], ['flowbitesvelte', 'Flowbite Svelte', ['svelte'], 'flowbite-svelte'], ['skeleton', 'Skeleton', ['svelte'], '@skeletonlabs/skeleton-svelte'],
  ['kobalte', 'Kobalte', ['solid'], '@kobalte/core'],
  ['ngmaterial', 'Angular Material', ['angular'], '@angular/material'], ['primeng', 'PrimeNG', ['angular'], 'primeng'], ['ngzorro', 'NG-ZORRO', ['angular'], 'ng-zorro-antd'],
  ['webawesome', 'Web Awesome', ['web'], '@awesome.me/webawesome'], ['bootstrap', 'Bootstrap', ['react', 'web'], 'bootstrap'], ['daisyui', 'daisyUI', ['web'], 'daisyui'], ['bulma', 'Bulma', ['web'], 'bulma'],
]

mkdirSync(DIR, { recursive: true })
rmSync(join(DIR, 'src'), { recursive: true, force: true })
cpSync(join(root, 'tests/beside'), DIR, { recursive: true })
for (const f of ['phone-input', 'stat-card', 'toggle-group', 'password-strength', 'rating-summary']) cpSync(join(root, `registry/generated/react/${f}.tsx`), join(DIR, `src/us/generated/${f}.tsx`))
if (!existsSync(join(DIR, 'node_modules/vite'))) { console.log('Installing…'); run('npm', ['install', '--no-audit', '--no-fund', '--legacy-peer-deps'], DIR) }
for (const name of ['core', 'theme', 'react']) {
  const to = join(DIR, 'node_modules/@uispace', name)
  rmSync(to, { recursive: true, force: true }); mkdirSync(to, { recursive: true })
  const tgz = JSON.parse(run('pnpm', ['pack', '--json', '--pack-destination', DIR], join(root, 'packages', name))).filename
  run('tar', ['xzf', resolve(DIR, tgz), '-C', to, '--strip', '1'], DIR); rmSync(resolve(DIR, tgz))
}
console.log('Building…')
run('npx', ['vite', 'build'], DIR)
const { preview } = await import(pathToFileURL(join(DIR, 'node_modules/vite/dist/node/index.js')))
const server = await preview({ root: DIR, preview: { port: 5199 }, logLevel: 'silent' })
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const open = async (query, bare = false) => {
  const p = await browser.newPage()
  await p.setViewport({ width: 1200, height: 900 })
  await p.goto(`http://localhost:5199/?theme=${bare ? 'none' : 'on'}&${query}`)
  await p.waitForSelector('body[data-ready=""]')
  await wait(1200)
  return p
}
// Everything a stylesheet can change, less what follows from size or moves by itself.
const MOVES = /^(perspective-origin|transform-origin|block-size|inline-size|height|width|transform|animation|transition|view-|inset|top|left|right|bottom|d$|stroke-dash)/.source
const looks = (p, sel) => p.$$eval(`${sel}, ${sel} *`, (els, moves) => els.map((e) => {
  const out = {}, skip = new RegExp(moves), { width, height } = e.getBoundingClientRect()
  for (const pseudo of [null, '::before', '::after']) {
    const s = getComputedStyle(e, pseudo)
    if (pseudo && s.content === 'none') continue
    for (const k of s) if (!skip.test(k) && !k.startsWith('--')) out[(pseudo ?? '') + k] = s.getPropertyValue(k)
  }
  return { ...out, tag: `${e.tagName}.${e.dataset.slot ?? ''}`, w: Math.round(width), h: Math.round(height) }
}), MOVES)
const SEEN = /^(padding-(top|left)|margin-(top|bottom|left)|border-top-width|background-color|font-size|display|border-top-left-radius|color|w|h)$/
/** How many elements differ; `seen` looks only at what a person would notice, over a pixel or two. */
const differ = (a, b, seen) => a.length !== b.length ? Math.max(a.length, b.length) : a.filter((x, i) => Object.keys(x).some((k) => {
  if (seen && !SEEN.test(k)) return false
  const [p, q] = [x, b[i]].map((o) => (seen && k === 'border-top-width' && o['border-top-style'] === 'none' ? '0px' : o[k]))
  return p !== q && !(seen && Math.abs(parseFloat(p) - parseFloat(q)) <= (/^(w|h)$/.test(k) ? 2 : 1) && !/color|display/.test(k))
})).length
const why = (a, b) => a.flatMap((x, i) => Object.keys(x).filter((k) => SEEN.test(k) && x[k] !== b[i]?.[k]).map((k) => `${x.tag} ${k} ${x[k]} -> ${b[i]?.[k]}`)).slice(0, 14).join('\n   ')
const popup = async (id) => {
  const p = await open(`dialog&lib=${id}`)
  try {
    const trigger = '.in-dialog [data-slot="popover-trigger"]', content = '[data-slot="popover-content"]'
    await p.waitForSelector(trigger, { timeout: 5000 })
    await p.click(trigger); await wait(600)
    const top = await p.$eval(`${content} input`, (i) => { const r = i.getBoundingClientRect(); return i.closest('[data-slot="popover-content"]').contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) })
    await p.click(`${content} input`); await p.keyboard.type('singap', { delay: 20 }); await wait(300)
    const typed = await p.$eval(`${content} input`, (i) => i.value)
    const row = (await p.evaluateHandle(() => [...document.querySelectorAll('[data-slot="popover-content"] *')].filter((e) => /Singapore/.test(e.textContent) && e.getClientRects().length).pop())).asElement()
    await row.click(); await wait(500)
    const chose = await p.evaluate((t) => /65/.test(document.querySelector(t).textContent), trigger)
    // Escape closes the popup and not the dialog around it; pressed again, the dialog.
    const dialogOpen = () => p.evaluate(() => !window.usClosed && !!document.querySelector('.in-dialog')?.getClientRects().length)
    const stayed = await dialogOpen()
    await p.click(trigger); await wait(500)
    await p.keyboard.press('Escape'); await wait(500)
    const popupGone = await p.evaluate((c) => !document.querySelector(c)?.getClientRects().length, content)
    const escape = popupGone && await dialogOpen()
    await p.keyboard.press('Escape'); await wait(600)
    return { works: top && typed === 'singap' && chose && stayed, escape, second: !(await dialogOpen()) }
  } catch (e) { return { works: false, escape: false, error: String(e).slice(0, 120) } } finally { await p.close() }
}

const alone = await open('us'); const us = await looks(alone, '#us > div'); await alone.close()
const libs = []
let bad = 0
for (const [id, name, frameworks, pkg] of LIBS.filter(([id]) => !only || only.includes(id))) {
  // Both ways round: the library's CSS before ours, and after it.
  const beside = async (lib) => {
    let p = await open(`lib=${lib}`, true); const before = await looks(p, '#lib'); await p.close()
    const r = { theirs: 0, ours: 0 }
    for (const order of ['', '&themefirst']) {
      p = await open(`us&lib=${lib}${order}`)
      const mine = await looks(p, '#us > div')
      r.theirs = Math.max(r.theirs, differ(before, await looks(p, '#lib')))
      const n = differ(us, mine, true)
      if (n && process.argv.includes('--why')) console.log(lib, order, why(us, mine))
      r.ours = Math.max(r.ours, n)
      await p.close()
    }
    return r
  }
  const plain = await beside(id)
  const pop = await popup(id)
  const needs = id === 'webawesome' ? 'theme file' : null // its webawesome.css styles bare elements: the page says to load a theme instead
  const ok = !plain.theirs && (!plain.ours || needs) && pop.works && pop.escape
  if (!ok) bad++
  libs.push({ id, name, frameworks, package: pkg, version: JSON.parse(readFileSync(join(DIR, 'node_modules', pkg, 'package.json'), 'utf8')).version, theirs: plain.theirs, ours: plain.ours, popup: pop.works, escape: pop.escape })
  console.log(`${ok ? '✓' : '✗'} ${name.padEnd(17)} theirs changed ${plain.theirs}, ours ${plain.ours}/${us.length}, popup ${pop.works ? 'works' : 'FAILS'}, Escape ${pop.escape ? 'closes only it' : 'FAILS'}${pop.second ? '' : ' (dialog ignores Escape)'}${pop.error ? ` ${pop.error}` : ''}`)
}
await browser.close(); await server.close()
if (!process.argv.includes('--no-write') && !only) writeFileSync(join(root, 'apps/site/data/beside.json'), `${JSON.stringify({ checked: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), uispace: JSON.parse(readFileSync(join(root, 'packages/theme/package.json'), 'utf8')).version, of: us.length, libs }, null, 2)}\n`)
console.log(`\n${libs.length - bad}/${libs.length} sit beside uispace.`)
process.exit(bad ? 1 : 0)

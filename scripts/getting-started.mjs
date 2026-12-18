#!/usr/bin/env node
// The live projects of the Getting started page (one per framework): the template in
// examples/getting-started/<fw>, the shared files, and the generated toggle group with its
// controller swapped for createKeepOneOn (step 5). Writes apps/site/data/getting-started.json,
// which the page hands to StackBlitz.
//
//   pnpm getting-started            write the JSON
//   pnpm getting-started --test     also install each project from npm, build it, and check
//                                   it in Chrome with the real mouse (--only react,vue)
import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname
const SRC = join(ROOT, 'examples/getting-started')
const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const EXT = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
const OPEN = { react: 'src/App.tsx', vue: 'src/App.vue', svelte: 'src/App.svelte', solid: 'src/App.tsx', angular: 'src/app/app.ts', web: 'src/main.ts' }

const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]))
const read = (dir) => Object.fromEntries(walk(dir).map((f) => [relative(dir, f), readFileSync(f, 'utf8')]))

/** The generated component, creating its controller with createKeepOneOn. */
function component(fw) {
  const file = readFileSync(join(ROOT, `registry/generated/${fw}/toggle-group.${EXT[fw]}`), 'utf8')
  const imp = "import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'"
  if (!file.includes(imp)) throw new Error(`${fw}: the toggle group's import changed`)
  const out = file
    .replace(imp, "import { type ToggleOption } from '@uispace/core/toggle-group'\nimport { createKeepOneOn } from '../../lib/keep-one-on' // step 5")
    .replace(/createToggleGroup\(/g, 'createKeepOneOn(')
  if (out.includes('createToggleGroup')) throw new Error(`${fw}: createToggleGroup left in the file`)
  return out
}

export function projects() {
  const shared = read(join(SRC, '_shared'))
  return Object.fromEntries(FWS.map((fw) => {
    const files = { ...shared, ...read(join(SRC, fw)), [`src/components/uispace/toggle-group.${EXT[fw]}`]: component(fw) }
    if (fw === 'svelte') files['src/components/uispace/toggle-group.svelte'] = files['src/components/uispace/toggle-group.svelte'].replace("import { createKeepOneOn } from '../../lib/keep-one-on' // step 5", "  import { createKeepOneOn } from '../../lib/keep-one-on' // step 5")
    return [fw, { open: OPEN[fw], component: `src/components/uispace/toggle-group.${EXT[fw]}`, files }]
  }))
}

const all = projects()
writeFileSync(join(ROOT, 'apps/site/data/getting-started.json'), JSON.stringify(all, null, 1) + '\n')
console.log(`getting-started.json: ${FWS.map((f) => `${f} ${Object.keys(all[f].files).length} files`).join(', ')}`)

if (process.argv.includes('--test')) {
  const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',') ?? (process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : FWS)
  const { default: puppeteer } = await import('puppeteer-core')
  const work = join(tmpdir(), 'uispace-getting-started')
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] })
  let failed = 0
  for (const [i, fw] of only.entries()) {
    const dir = join(work, fw)
    rmSync(dir, { recursive: true, force: true })
    for (const [f, text] of Object.entries(all[fw].files)) { mkdirSync(join(dir, f, '..'), { recursive: true }); writeFileSync(join(dir, f), text) }
    try {
      execFileSync('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], { cwd: dir, stdio: 'pipe' })
      execFileSync('npm', ['run', 'build'], { cwd: dir, stdio: 'pipe' })
      const out = fw === 'angular' ? join(dir, 'dist/app/browser') : join(dir, 'dist')
      const port = 4900 + i
      const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: out, stdio: 'ignore' })
      await new Promise((r) => setTimeout(r, 700))
      const page = await browser.newPage()
      const errors = []
      page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && !/favicon|status of 404/.test(m.text() + m.location()?.url) && errors.push(m.text()))
      page.on('pageerror', (e) => errors.push(String(e)))
      await page.setViewport({ width: 900, height: 700 })
      await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle0' })
      const groups = await page.$$('[data-slot="toggle-group"]')
      const pressed = (g) => g.$$eval('[data-slot="toggle-group-item"]', (els) => els.filter((e) => e.getAttribute('aria-pressed') === 'true').map((e) => e.textContent.trim()))
      const press = async (g, n) => { const b = (await g.$$('[data-slot="toggle-group-item"]'))[n]; const r = await b.boundingBox(); await page.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await new Promise((r) => setTimeout(r, 150)) }
      const check = []
      await press(groups[0], 1)
      check.push(['use: pressing List picks it', (await pressed(groups[0])).join() === 'List'])
      check.push(['style: the class is on the root', await groups[1].evaluate((e) => e.classList.contains('view-switch') && getComputedStyle(e).borderRadius === '999px')])
      check.push(['style: the theme still styles the items', await groups[1].$eval('[data-slot="toggle-group-item"]', (e) => parseFloat(getComputedStyle(e).paddingLeft) > 0)])
      await press(groups[2], 1)
      check.push(['behaviour: multiple adds Doing', (await pressed(groups[2])).join() === 'To do,Doing'])
      await press(groups[2], 0); await press(groups[2], 1)
      check.push(['behaviour: the last one stays on', (await pressed(groups[2])).join() === 'Doing'])
      check.push(['the value shows the change', (await page.$$eval('.demo p', (ps) => ps[2].textContent)).trim().endsWith(': doing')])
      check.push(['no errors or warnings', errors.length === 0])
      if (process.env.DEBUG) console.log(await page.$$eval('.demo p', (ps) => ps.map((p) => p.textContent)))
      await page.keyboard.press('Tab')
      server.kill()
      await page.close()
      const bad = check.filter(([, ok]) => !ok)
      console.log(`${fw}: ${bad.length ? 'FAIL' : 'ok'}${bad.length ? ` (${bad.map(([n]) => n).join('; ')})` : ''}${errors.length ? `\n  ${errors.slice(0, 3).join('\n  ')}` : ''}`)
      if (bad.length) failed++
    } catch (e) {
      failed++
      console.log(`${fw}: FAIL\n${String(e.stdout ?? '').slice(-1500)}${String(e.stderr ?? e).slice(-1500)}`)
    }
  }
  await browser.close()
  process.exit(failed ? 1 : 0)
}

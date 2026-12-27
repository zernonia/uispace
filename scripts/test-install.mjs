// pnpm test:install: installs uispace into new and existing projects in every framework, the way
// the docs say, then builds each one and renders it in Chrome. The results go to
// apps/site/data/compat.json, which the site's Compatibility page shows. Run it before a release.
//
//   pnpm test:install                  the registry on uispace.dev, the packages on npm
//   pnpm test:install --local          this checkout: the registry from apps/site/dist (build the
//                                      site first) and the packages packed from packages/*
//   pnpm test:install --pm pnpm        install with pnpm (or yarn, bun); npm by default
//   pnpm test:install --only react-vite,angular   runs these, and updates their rows
//   pnpm test:install --keep           keep the projects (in $TMPDIR/uispace-install)
//   pnpm test:install --no-write       print the results, leave compat.json alone
//
// React, Vue and Svelte go through their shadcn CLIs; Solid, Angular and Web Components follow the
// registry JSON by hand (files at their path, the components in `uses` and `blocks`, the
// dependencies as listed, the theme @imported from CSS). Every project gets the same items, and
// the existing ones already have shadcn's own button and card beside them.
import { execFileSync, spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync, cpSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)
const opt = (name, fallback) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : fallback)
const LOCAL = flag('local')
const PM = opt('pm', 'npm')
const ONLY = opt('only', '').split(',').filter(Boolean)
const WORK = join(tmpdir(), 'uispace-install')
const SITE = 'https://uispace.dev'
const fixtures = join(root, 'tests/install')

// What every project installs: a primitive, a UI component, motion, a chart, a block, a component
// that comes as parts, a gesture component, a table, a composed block (photo-grid uses image-zoom
// and lightbox), a tile map (MapLibre) and a whole page template (its 11 blocks come with it).
const ITEMS = ['button', 'stat-card', 'theme-toggle', 'area-chart', 'pricing-slider', 'emoji-picker', 'swipe-deck', 'data-table', 'photo-grid', 'tile-map', 'saas-landing']
const MOUNTED = ITEMS.filter((s) => s !== 'button' && s !== 'saas-landing')

// ---------------------------------------------------------------- helpers

const log = (...a) => console.log(...a)
function run(cmd, list, cwd, { input, env, timeout = 15 * 60_000, tty = false } = {}) {
  const started = Date.now()
  // shadcn-svelte asks before it edits the stylesheet even with -y: answer as a person would
  // (Enter, for its default Yes) through a terminal.
  const [file, argv] = tty ? ['python3', ['-I', join(WORK, 'enter.py'), cmd, ...list]] : [cmd, list]
  try {
    const out = execFileSync(file, argv, { cwd, input, env: { ...process.env, CI: '1', ...env }, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'], timeout, maxBuffer: 64 * 1024 * 1024 })
    return { ok: true, ms: Date.now() - started, out }
  } catch (e) {
    return { ok: false, ms: Date.now() - started, out: `${e.stdout ?? ''}\n${e.stderr ?? ''}`.replace(/\x1b\[[0-9;?]*[a-zA-Z]/g, '') }
  }
}
const lastLines = (text, n = 12) => text.trim().split('\n').filter((l) => /error|Error|ERR|failed|✘|×/.test(l)).slice(-n).join('\n') || text.trim().split('\n').slice(-n).join('\n')
const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'))
const writeJson = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n')
const edit = (p, fn) => writeFileSync(p, fn(readFileSync(p, 'utf8')))
const version = (dir, pkg) => {
  try { return readJson(join(dir, 'node_modules', pkg, 'package.json')).version } catch { return null }
}

const PMS = {
  npm: { add: ['install'], dev: ['install', '-D'], install: ['install'], dlx: ['npx', ['-y']], lock: 'package-lock.json' },
  pnpm: { add: ['add'], dev: ['add', '-D'], install: ['install'], dlx: ['pnpm', ['dlx']], lock: 'pnpm-lock.yaml' },
  yarn: { add: ['add'], dev: ['add', '-D'], install: ['install'], dlx: ['npx', ['-y']], lock: 'yarn.lock' },
  bun: { add: ['add'], dev: ['add', '-d'], install: ['install'], dlx: ['bunx', ['--bun']], lock: 'bun.lock' },
}
const pm = PMS[PM]
if (!pm) throw new Error(`--pm: one of ${Object.keys(PMS).join(', ')}`)
const dlx = (pkg, list, cwd, o) => run(pm.dlx[0], [...pm.dlx[1], pkg, ...list], cwd, o)
// A project's own binary, through its package manager: npx refuses a project whose devEngines
// names another one (sv create writes devEngines.packageManager).
const EXEC = { npm: ['npx', []], pnpm: ['pnpm', ['exec']], yarn: ['yarn', []], bun: ['bunx', []] }
const exec = (list, cwd, o) => run(EXEC[PM][0], [...EXEC[PM][1], ...list], cwd, o)
const add = (cwd, pkgs) => (pinLocal(cwd), run(PM, [...pm.add, ...pkgs], cwd))

/** --local: every @uispace/* package resolves to this checkout's tarball, also as a dependency of
 *  another (@uispace/web needs @uispace/core, which npm may not have at this version yet). npm
 *  takes the tarballs straight; the others read their override field. */
function pinLocal(dir) {
  if (!LOCAL || PM === 'npm' || !Object.keys(TARBALLS).length) return
  const file = join(dir, 'package.json')
  const json = readJson(file)
  const pins = Object.fromEntries(Object.entries(TARBALLS).map(([n, f]) => [n, `file:${f}`]))
  if (PM === 'pnpm') json.pnpm = { ...json.pnpm, overrides: { ...json.pnpm?.overrides, ...pins } }
  else if (PM === 'yarn') json.resolutions = { ...json.resolutions, ...pins }
  else json.overrides = { ...json.overrides, ...pins }
  writeJson(file, json)
}

/** Moves a scaffolded project to the package manager under test, so the CLIs see its lockfile. */
function adopt(dir) {
  if (PM === 'npm') return { ok: true, ms: 0, out: '' }
  for (const f of ['package-lock.json', 'node_modules']) rmSync(join(dir, f), { recursive: true, force: true })
  return run(PM, pm.install, dir)
}

// ---------------------------------------------------------------- the registry and the packages

let REG = `${SITE}/r`
let server
/** --local: serves apps/site/dist with the registry's own links pointing back at this server. It runs
 *  in a child process: the CLIs run with execFileSync, which would stall a server in this one. */
async function serveLocal() {
  const dist = join(root, 'apps/site/dist')
  if (!existsSync(join(dist, 'r/theme.json'))) throw new Error('--local needs the built site: pnpm --filter site build')
  const code = `
    const { createServer } = require('node:http'), { join } = require('node:path'), { existsSync, readFileSync } = require('node:fs')
    const [dist, site] = process.argv.slice(1)
    let reg
    const server = createServer((req, res) => {
      const file = join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname))
      if (!file.startsWith(dist) || !existsSync(file)) return res.writeHead(404).end()
      res.writeHead(200, { 'content-type': 'application/json' }).end(readFileSync(file, 'utf8').replaceAll(site + '/r/', reg + '/'))
    })
    server.listen(0, '127.0.0.1', () => { reg = 'http://127.0.0.1:' + server.address().port + '/r'; console.log(reg) })`
  server = spawn(process.execPath, ['-e', code, dist, SITE], { stdio: ['ignore', 'pipe', 'inherit'] })
  REG = await new Promise((resolve, reject) => {
    server.stdout.once('data', (d) => resolve(String(d).trim()))
    server.once('exit', (c) => reject(new Error(`registry server exited (${c})`)))
  })
}

const TARBALLS = {}
/** --local: the packages as they would be published (pnpm pack resolves workspace: versions). */
function packLocal() {
  const out = join(WORK, 'packages')
  mkdirSync(out, { recursive: true })
  for (const name of ['core', 'theme', 'scenes', 'maps', 'web', 'react', 'vue', 'svelte', 'solid', 'angular']) {
    const r = run('pnpm', ['pack', '--pack-destination', out], join(root, 'packages', name))
    if (!r.ok) throw new Error(`pnpm pack ${name}: ${lastLines(r.out)}`)
  }
  for (const f of readdirSync(out)) TARBALLS[`@uispace/${f.replace(/^uispace-/, '').replace(/-\d.*$/, '')}`] = join(out, f)
}

/** --local: whatever @uispace/* the registry installed from npm, swapped for this checkout's. */
function useLocal(dir) {
  if (!LOCAL) return { ok: true, ms: 0, out: '' }
  const json = readJson(join(dir, 'package.json'))
  const ours = Object.keys({ ...json.dependencies, ...json.devDependencies }).filter((d) => TARBALLS[d])
  return ours.length ? add(dir, ours.map((d) => (PM === 'npm' ? TARBALLS[d] : `${d}@file:${TARBALLS[d]}`))) : { ok: true, ms: 0, out: '' }
}

/** By hand, as the registry JSON says: files at their path, then what the item uses. */
async function byHand(fw, dir, base) {
  const seen = new Set()
  const deps = new Set()
  const walk = async (slug) => {
    if (seen.has(slug)) return
    seen.add(slug)
    const res = await fetch(`${REG}/${fw}/${slug}.json`)
    if (!res.ok) throw new Error(`${fw}/${slug}.json: HTTP ${res.status}`)
    const item = await res.json()
    for (const f of item.files) {
      const target = join(dir, base, f.path)
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, f.content)
    }
    for (const d of item.dependencies) deps.add(d)
    for (const u of [...(item.uses ?? []), ...(item.blocks ?? [])]) await walk(u)
  }
  for (const s of ITEMS) await walk(s)
  const list = [...deps].map((d) => (LOCAL && TARBALLS[d] ? (PM === 'npm' ? TARBALLS[d] : `${d}@file:${TARBALLS[d]}`) : d))
  const r = add(dir, list)
  return { ...r, out: `${seen.size} items, ${deps.size} packages\n${r.out}` }
}

const urls = (fw) => ITEMS.map((s) => `${REG}/${fw}/${s}.json`)

// ---------------------------------------------------------------- the projects

const data = () => readFileSync(join(fixtures, 'data.ts'), 'utf8')
const page = (id) => readFileSync(join(fixtures, 'pages', readdirSync(join(fixtures, 'pages')).find((f) => f.startsWith(`${id}.`))), 'utf8')
const registries = (dir, url) => edit(join(dir, 'components.json'), (t) => JSON.stringify({ ...JSON.parse(t), registries: { '@uispace': url } }, null, 2))

const PROJECTS = [
  {
    id: 'react-next', framework: 'react', state: 'new', stack: 'Next.js (App Router)', via: 'shadcn', versions: ['next', 'react', 'typescript'],
    steps: (dir, name) => [
      ['Create with shadcn init', () => dlx('shadcn@latest', ['init', '-t', 'next', '-n', name, '-d'], WORK)],
      ['Use the package manager', () => adopt(dir)],
      ['Add the uispace registry', () => (registries(dir, `${REG}/{name}.json`), { ok: true, ms: 0, out: '' })],
      ['shadcn add @uispace/…', () => dlx('shadcn@latest', ['add', ...ITEMS.map((s) => `@uispace/${s}`), '-y'], dir)],
      ['Local packages', () => useLocal(dir)],
      ['Write the page', () => (writeFileSync(join(dir, 'lib/data.ts'), data()), writeFileSync(join(dir, 'app/page.tsx'), page('react-next')), { ok: true, ms: 0, out: '' })],
      ['Build', () => run('npx', ['next', 'build'], dir)],
    ],
    serve: (dir, port) => ['npx', ['next', 'start', '-p', String(port)], dir],
  },
  {
    id: 'react-vite', framework: 'react', state: 'existing', stack: 'Vite', via: 'shadcn', versions: ['vite', 'react', 'typescript'],
    steps: (dir, name) => [
      ['Create with shadcn init', () => dlx('shadcn@latest', ['init', '-t', 'vite', '-n', name, '-d'], WORK)],
      ['Use the package manager', () => adopt(dir)],
      ['Existing: shadcn add button card', () => dlx('shadcn@latest', ['add', 'button', 'card', '-y'], dir)],
      ['Add the uispace registry', () => (registries(dir, `${REG}/{name}.json`), { ok: true, ms: 0, out: '' })],
      ['shadcn add @uispace/…', () => dlx('shadcn@latest', ['add', ...ITEMS.map((s) => `@uispace/${s}`), '-y'], dir)],
      ['Local packages', () => useLocal(dir)],
      ['Write the page', () => (writeFileSync(join(dir, 'src/data.ts'), data()), writeFileSync(join(dir, 'src/App.tsx'), page('react-vite')), { ok: true, ms: 0, out: '' })],
      ['Type-check and build', () => run(PM, ['run', 'build'], dir)],
    ],
    serve: (dir, port) => ['npx', ['vite', 'preview', '--port', String(port), '--strictPort'], dir],
  },
  {
    id: 'vue-vite', framework: 'vue', state: 'new', stack: 'Vite', via: 'shadcn-vue', versions: ['vite', 'vue', 'typescript'],
    steps: (dir, name) => [
      ['Create with shadcn-vue init', () => dlx('shadcn-vue@latest', ['init', '-t', 'vite', '-n', name, '-d'], WORK, { input: '' })],
      ['Use the package manager', () => adopt(dir)],
      ['Add the uispace registry', () => (registries(dir, `${REG}/shadcn-vue/{name}.json`), { ok: true, ms: 0, out: '' })],
      ['shadcn-vue add @uispace/…', () => dlx('shadcn-vue@latest', ['add', ...ITEMS.map((s) => `@uispace/${s}`), '-y'], dir, { input: '' })],
      ['Local packages', () => useLocal(dir)],
      ['Write the page', () => (writeFileSync(join(dir, 'src/data.ts'), data()), writeFileSync(join(dir, 'src/App.vue'), page('vue-vite')), { ok: true, ms: 0, out: '' })],
      ['Type-check and build', () => run(PM, ['run', 'build'], dir)],
    ],
    serve: (dir, port) => ['npx', ['vite', 'preview', '--port', String(port), '--strictPort'], dir],
  },
  {
    id: 'vue-nuxt', framework: 'vue', state: 'existing', stack: 'Nuxt 4 (server rendered)', via: 'shadcn-vue', versions: ['nuxt', 'vue', 'typescript'],
    steps: (dir, name) => [
      ['Create with shadcn-vue init', () => dlx('shadcn-vue@latest', ['init', '-t', 'nuxt', '-n', name, '-d'], WORK, { input: '' })],
      ['Use the package manager', () => adopt(dir)],
      ['Existing: shadcn-vue add button card', () => dlx('shadcn-vue@latest', ['add', 'button', 'card', '-y'], dir, { input: '' })],
      ['Add the uispace registry', () => (registries(dir, `${REG}/shadcn-vue/{name}.json`), { ok: true, ms: 0, out: '' })],
      ['shadcn-vue add @uispace/…', () => dlx('shadcn-vue@latest', ['add', ...ITEMS.map((s) => `@uispace/${s}`), '-y'], dir, { input: '' })],
      ['Local packages', () => useLocal(dir)],
      ['Write the page', () => (mkdirSync(join(dir, 'app/lib'), { recursive: true }), writeFileSync(join(dir, 'app/lib/data.ts'), data()), writeFileSync(join(dir, 'app/pages/index.vue'), page('vue-nuxt')), { ok: true, ms: 0, out: '' })],
      ['Build', () => run('npx', ['nuxi', 'build'], dir)],
    ],
    serve: (dir, port) => ['node', ['.output/server/index.mjs'], dir, { PORT: String(port) }],
  },
  {
    id: 'svelte-kit', framework: 'svelte', state: 'existing', stack: 'SvelteKit (server rendered)', via: 'shadcn-svelte', versions: ['@sveltejs/kit', 'svelte', 'typescript'],
    // Two steps here are for shadcn-svelte on SvelteKit 3, not for uispace (see Troubleshooting):
    // the tsconfig paths it reads, and the $lib alias its components import.
    workarounds: ['$lib paths in tsconfig (shadcn-svelte 1.x reads them; SvelteKit 3 no longer writes them)', '$lib alias in sveltekit() (SvelteKit 3 removed $lib; shadcn-svelte’s own components still import it)'],
    steps: (dir, name) => [
      ['Create with sv create', () => dlx('sv', ['create', name, '--template', 'minimal', '--types', 'ts', '--add', 'tailwindcss=plugins:none', '--install', PM, '--no-dir-check'], WORK, { input: '' })],
      ['Workaround: $lib paths and alias', () => {
        edit(join(dir, 'tsconfig.json'), (t) => t.replace('"strict": true', '"strict": true,\n\t\t"paths": { "$lib": ["./src/lib"], "$lib/*": ["./src/lib/*"] }'))
        edit(join(dir, 'vite.config.ts'), (t) => t.replace('sveltekit({', "sveltekit({\n\t\t\talias: { $lib: 'src/lib' },"))
        return exec(['svelte-kit', 'sync'], dir)
      }],
      ['Existing: shadcn-svelte init', () => dlx('shadcn-svelte@latest', ['init', '--preset', 'vega', '--base-color', 'neutral', '--css', 'src/routes/layout.css', '--components-alias', '$lib/components', '--lib-alias', '$lib', '--utils-alias', '$lib/utils', '--hooks-alias', '$lib/hooks', '--ui-alias', '$lib/components/ui'], dir, { tty: true })],
      ['Existing: shadcn-svelte add button card', () => dlx('shadcn-svelte@latest', ['add', 'button', 'card', '-y'], dir, { tty: true })],
      ['shadcn-svelte add <url>…', () => dlx('shadcn-svelte@latest', ['add', ...urls('shadcn-svelte'), '-y', '-o'], dir, { tty: true })],
      ['Local packages', () => useLocal(dir)],
      ['Write the page', () => (writeFileSync(join(dir, 'src/lib/data.ts'), data()), writeFileSync(join(dir, 'src/routes/+page.svelte'), page('svelte-kit')), add(dir, ['-D', 'shadcn-svelte']))],
      ['svelte-check', () => { const s = exec(['svelte-kit', 'sync'], dir); return s.ok ? exec(['svelte-check', '--fail-on-warnings'], dir) : s }],
      ['Build', () => run(PM, ['run', 'build'], dir)],
    ],
    serve: (dir, port) => [EXEC[PM][0], [...EXEC[PM][1], 'vite', 'preview', '--port', String(port), '--strictPort'], dir],
  },
  {
    id: 'solid-vite', framework: 'solid', state: 'new', stack: 'Vite', via: 'by hand', versions: ['vite', 'solid-js', 'typescript'],
    steps: (dir, name) => [
      ['Create with create-vite', () => run('npm', ['create', '-y', 'vite@latest', name, '--', '--template', 'solid-ts', '--no-interactive'], WORK, { input: '' })],
      ['Install', () => run(PM, pm.install, dir)],
      ['Files and packages from the registry JSON', () => byHand('solid', dir, 'src')],
      ['@import the theme in CSS', () => (edit(join(dir, 'src/index.css'), (t) => `@import "@uispace/theme";\n${t}`), { ok: true, ms: 0, out: '' })],
      ['Write the page', () => (writeFileSync(join(dir, 'src/data.ts'), data()), writeFileSync(join(dir, 'src/App.tsx'), page('solid-vite')), { ok: true, ms: 0, out: '' })],
      ['Type-check and build', () => run(PM, ['run', 'build'], dir)],
    ],
    serve: (dir, port) => ['npx', ['vite', 'preview', '--port', String(port), '--strictPort'], dir],
  },
  {
    id: 'angular', framework: 'angular', state: 'new', stack: 'Angular CLI (zoneless)', via: 'by hand', versions: ['@angular/core', 'typescript'],
    // The page holds a tile map (MapLibre, about 1 MB) and a whole template in one bundle: more
    // than Angular's default 1 MB budget, which an app would meet with @defer.
    workarounds: ['Initial budget raised: the test page puts MapLibre and a full template in one bundle'],
    steps: (dir, name) => [
      ['Create with ng new', () => dlx('@angular/cli@latest', ['new', name, '--defaults', '--skip-git', '--style=css', '--ssr=false', '--zoneless', `--package-manager=${PM}`], WORK, { input: '' })],
      ['Files and packages from the registry JSON', () => byHand('angular', dir, 'src/app')],
      ['@import the theme in CSS', () => (edit(join(dir, 'src/styles.css'), (t) => `@import "@uispace/theme";\n${t}`), { ok: true, ms: 0, out: '' })],
      ['Write the page', () => {
        writeFileSync(join(dir, 'src/app/data.ts'), data())
        writeFileSync(join(dir, 'src/app/app.ts'), page('angular'))
        for (const f of ['app.html', 'app.spec.ts']) rmSync(join(dir, 'src/app', f), { force: true })
        edit(join(dir, 'angular.json'), (t) => t.replace(/"maximumWarning": "500kB",\s*"maximumError": "1MB"/, '"maximumWarning": "4MB", "maximumError": "6MB"'))
        return { ok: true, ms: 0, out: '' }
      }],
      ['Build', () => run('npx', ['ng', 'build'], dir)],
    ],
    serve: (dir, port, name) => ['python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], join(dir, 'dist', name, 'browser')],
  },
  {
    id: 'web-vite', framework: 'web', state: 'new', stack: 'Vite (vanilla TypeScript)', via: 'by hand', versions: ['vite', 'typescript'],
    steps: (dir, name) => [
      ['Create with create-vite', () => run('npm', ['create', '-y', 'vite@latest', name, '--', '--template', 'vanilla-ts', '--no-interactive'], WORK, { input: '' })],
      ['Install', () => run(PM, pm.install, dir)],
      ['Files and packages from the registry JSON', () => byHand('web', dir, 'src')],
      ['@import the theme in CSS', () => (edit(join(dir, 'src/style.css'), (t) => `@import "@uispace/theme";\n${t}`), { ok: true, ms: 0, out: '' })],
      ['Write the page', () => (writeFileSync(join(dir, 'src/data.ts'), data()), writeFileSync(join(dir, 'src/main.ts'), page('web-vite')), { ok: true, ms: 0, out: '' })],
      ['Type-check and build', () => run(PM, ['run', 'build'], dir)],
    ],
    serve: (dir, port) => ['npx', ['vite', 'preview', '--port', String(port), '--strictPort'], dir],
  },
]

// ---------------------------------------------------------------- rendering

/** Every uispace element's place and look, to hold two builds of a page against each other. */
const looks = (page) => page.evaluate(() => [...document.querySelectorAll('[data-us], [data-us] *')].map((e) => {
  const s = getComputedStyle(e), r = e.getBoundingClientRect()
  return `${e.tagName.toLowerCase()}[${e.dataset.slot ?? ''}] ${['display', 'position', 'color', 'backgroundColor', 'borderTopWidth', 'borderTopLeftRadius', 'boxShadow', 'paddingTop', 'paddingLeft', 'gap', 'fontSize', 'fontWeight', 'lineHeight', 'cursor', 'fill', 'stroke', 'animationName'].map((k) => s[k]).join('|')}|${Math.round(r.width)}x${Math.round(r.height)}`
}))

/** The recommended setup: the theme's plugin, in the config the project has or in .postcssrc.json. */
function usePlugin(p, dir) {
  const ID = '@uispace/theme/postcss'
  if (p.id === 'vue-nuxt') { edit(join(dir, 'nuxt.config.ts'), (t) => t.replace('defineNuxtConfig({', `defineNuxtConfig({\n  postcss: { plugins: { '${ID}': {} } },`)); return }
  const own = ['postcss.config.mjs', 'postcss.config.js'].map((f) => join(dir, f)).find(existsSync)
  if (!own) { writeJson(join(dir, '.postcssrc.json'), { plugins: { [ID]: {} } }); return }
  edit(own, (t) => { const out = t.replace(/plugins:\s*\{/, `plugins: {\n    "${ID}": {},`); if (out === t) throw new Error(`${own}: no plugins to add to`); return out })
}
/** All the CSS a build wrote. */
const cssOf = (dir) => {
  let n = 0
  const walk = (at) => { for (const e of readdirSync(at, { withFileTypes: true })) { const f = join(at, e.name); if (e.isDirectory()) { if (!/^(node_modules|server|cache|dev|types|src|ssr)$/.test(e.name)) walk(f) } else if (e.name.endsWith('.css')) n += gzipSync(readFileSync(f)).length } }
  for (const d of ['dist', '.next/static', '.output/public', '.svelte-kit/output/client']) if (existsSync(join(dir, d))) walk(join(dir, d))
  return +(n / 1024).toFixed(1)
}

async function render(browser, url) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1280, height: 900 })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 240)))
  // Map tiles and web fonts come from third parties: their failures aren't the install's.
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource|cartocdn|basemaps|fonts\./.test(m.text()) && errors.push(m.text().slice(0, 240)))
  let status = 0
  for (let i = 0; i < 30 && !status; i++) {
    status = await page.goto(url, { waitUntil: 'networkidle2', timeout: 60_000 }).then((r) => r?.status() ?? 0).catch(() => 0)
    if (!status) await new Promise((r) => setTimeout(r, 1000))
  }
  await new Promise((r) => setTimeout(r, 2500))
  const found = await page.evaluate((want) => ({
    mounted: Object.fromEntries(want.map((s) => [s, !!document.querySelector(`[data-slot="${s}"]`)])),
    blocks: document.querySelectorAll('[data-template] [data-slot="template-section"]').length,
    themed: (() => { const card = document.querySelector('[data-slot="stat-card"]'); return !!card && !!getComputedStyle(card).getPropertyValue('--us-spring-snappy-duration').trim() && getComputedStyle(card).borderTopWidth === '1px' })(),
    // The theme leaves the page alone: nothing on the page itself, and a part of another
    // library with one of our names (here a badge) looks as it would without us.
    apart: (() => {
      if (getComputedStyle(document.documentElement).getPropertyValue('--us-raised').trim()) return false
      const [a, b] = ['badge', 'none'].map((slot) => { const e = document.createElement('span'); e.dataset.slot = slot; document.body.append(e); const s = getComputedStyle(e); const look = [s.padding, s.backgroundColor, s.borderRadius, s.fontSize].join(); e.remove(); return look })
      return a === b
    })(),
    // The page gives the stat card a class: it lands on the card's root, as on any element.
    classed: !!document.querySelector('[data-slot="stat-card"].install-class'),
  }), MOUNTED).catch(() => ({ mounted: {}, blocks: 0, themed: false, classed: false, apart: false }))
  const look = await looks(page).catch(() => [])
  await page.close()
  return { status, errors, look, ...found }
}

// ---------------------------------------------------------------- run

rmSync(WORK, { recursive: true, force: true })
mkdirSync(WORK, { recursive: true })
writeFileSync(join(WORK, 'enter.py'), `import os, pty, sys, time, select
pid, fd = pty.fork()
if pid == 0:
    os.execvp(sys.argv[1], sys.argv[1:])
last = time.time()
while True:
    r, _, _ = select.select([fd], [], [], 1.0)
    if r:
        try: data = os.read(fd, 4096)
        except OSError: break
        if not data: break
        sys.stdout.buffer.write(data); sys.stdout.flush(); last = time.time()
    elif time.time() - last > 3:
        os.write(fd, b'\\r'); last = time.time()
_, status = os.waitpid(pid, 0)
sys.exit(os.waitstatus_to_exitcode(status))
`)
if (LOCAL) {
  log('Packing this checkout and serving the built registry…')
  packLocal()
  await serveLocal()
}
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const results = []
let port = 4800
for (const p of PROJECTS.filter((x) => !ONLY.length || ONLY.includes(x.id))) {
  const name = `us-${p.id}`
  const dir = join(WORK, name)
  log(`\n${p.id} (${p.state} ${p.stack}, ${p.via})`)
  const steps = []
  let ok = true
  for (const [label, fn] of p.steps(dir, name)) {
    const r = await fn()
    steps.push({ step: label, ok: r.ok, seconds: Math.round(r.ms / 100) / 10, ...(r.ok ? {} : { output: lastLines(r.out) }) })
    log(`  ${r.ok ? '✓' : '✗'} ${label} (${Math.round(r.ms / 1000)}s)${r.ok ? '' : `\n${lastLines(r.out).replace(/^/gm, '      ')}`}`)
    if (!r.ok) { ok = false; break }
  }
  let view = null
  if (ok) {
    const [cmd, list, cwd, env] = p.serve(dir, ++port, name)
    const child = spawn(cmd, list, { cwd, env: { ...process.env, ...env }, stdio: 'ignore', detached: true })
    try {
      view = await render(browser, `http://127.0.0.1:${port}/`)
    } finally {
      try { process.kill(-child.pid) } catch {}
    }
    const missing = Object.entries(view.mounted).filter(([, m]) => !m).map(([s]) => s)
    ok = view.status === 200 && !view.errors.length && !missing.length && view.blocks === 11 && view.themed && view.classed && (view.apart || !/^shadcn/.test(p.via))
    log(`  ${ok ? '✓' : '✗'} Render: HTTP ${view.status}, ${MOUNTED.length - missing.length}/${MOUNTED.length} mounted, template ${view.blocks}/11 blocks, theme ${view.themed ? 'loaded' : 'missing'}, class on the root ${view.classed ? 'yes' : 'no'}${view.errors.length ? `, errors:\n      ${view.errors.join('\n      ')}` : ''}${missing.length ? `, missing: ${missing.join(', ')}` : ''}`)
  }
  // Again with the theme's plugin: the same page, from a fraction of the CSS.
  let plugin = null
  if (ok) {
    const before = cssOf(dir)
    usePlugin(p, dir)
    const [label, build] = p.steps(dir, name).at(-1)
    const r = await build()
    if (r.ok) {
      const [cmd, list, cwd, env] = p.serve(dir, ++port, name)
      const child = spawn(cmd, list, { cwd, env: { ...process.env, ...env }, stdio: 'ignore', detached: true })
      let v
      try { v = await render(browser, `http://127.0.0.1:${port}/`) } finally { try { process.kill(-child.pid) } catch {} }
      const differ = v.look.length === view.look.length ? view.look.filter((l, i) => l !== v.look[i]).map((l) => `${l}\n        now ${v.look[view.look.indexOf(l)]}`) : [`${view.look.length} elements, now ${v.look.length}`]
      plugin = { ok: v.status === 200 && !v.errors.length && !differ.length && cssOf(dir) < before / 2, css: [before, cssOf(dir)] }
      log(`  ${plugin.ok ? '✓' : '✗'} With the plugin: ${before} kB of CSS, now ${plugin.css[1]} kB, ${v.look.length} elements, ${differ.length} differ${differ.length ? `\n      ${differ.slice(0, 6).join('\n      ')}` : ''}${v.errors.join('\n')}`)
    } else { plugin = { ok: false }; log(`  ✗ With the plugin: ${label}\n${lastLines(r.out)}`) }
    ok = plugin.ok
  }
  results.push({
    id: p.id, framework: p.framework, state: p.state, stack: p.stack, via: p.via, ok,
    versions: Object.fromEntries(p.versions.map((v) => [v, version(dir, v)]).filter(([, v]) => v)),
    ...(p.workarounds ? { workarounds: p.workarounds } : {}),
    steps,
    ...(plugin ? { plugin } : {}),
    ...(view ? { render: { status: view.status, mounted: Object.values(view.mounted).filter(Boolean).length, of: MOUNTED.length, blocks: view.blocks, errors: view.errors } } : {}),
  })
}
await browser.close()
server?.kill()

const report = {
  checked: new Date().toISOString().slice(0, 10),
  uispace: readJson(join(root, 'packages/core/package.json')).version,
  packages: LOCAL ? 'packed from this checkout' : 'npm',
  registry: LOCAL ? 'built from this checkout' : `${SITE}/r`,
  packageManager: PM,
  items: ITEMS,
  projects: results,
}
const passed = results.filter((r) => r.ok).length
log(`\n${passed}/${results.length} projects passed (${PM}, packages ${report.packages}).`)
if (!flag('no-write')) {
  // One file per package manager the check ran with; npm's is the one the page leads with.
  const file = join(root, 'apps/site/data/compat.json')
  const all = existsSync(file) ? readJson(file) : {}
  const last = all[PM]
  // With --only, the rows just run replace theirs in a report of the same version and source.
  const same = last?.uispace === report.uispace && last?.packages === report.packages
  if (ONLY.length && !same) { log('Not written: --only needs a full report of this version first.'); process.exit(passed === results.length ? 0 : 1) }
  all[PM] = ONLY.length ? { ...report, projects: last.projects.map((x) => results.find((r) => r.id === x.id) ?? x) } : report
  writeJson(file, all)
  log(`Wrote apps/site/data/compat.json (${PM}).`)
}
if (!flag('keep')) rmSync(WORK, { recursive: true, force: true })
process.exit(passed === results.length ? 0 : 1)

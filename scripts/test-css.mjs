// uispace beside each CSS framework, in a fresh Vite project per framework (Web Components, so
// nothing else differs): the theme still styles a uispace button (the framework's reset didn't
// flatten it), and a class from the framework on a uispace component wins over the theme. Each
// setup is the one the CSS frameworks page shows; the "without" rows are the same project with
// the one line the page asks for left out, to show what it is for.
// Usage: pnpm test:css [name…] [--local]   Writes apps/site/data/css-frameworks.json (all of them only).
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, copyFileSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { execSync, spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'

const repo = fileURLToPath(new URL('..', import.meta.url))
const ROOT = join(tmpdir(), 'uispace-css')
const STAT = join(repo, 'registry/generated/web/stat-card.ts')
const V = JSON.parse(readFileSync(join(repo, 'packages/core/package.json'), 'utf8')).version
// --local: the packages of this checkout, packed (before a release, when npm doesn't have them yet).
const own = Object.fromEntries(['core', 'theme', 'web'].map((name) => {
  if (!process.argv.includes('--local')) return [`@uispace/${name}`, V]
  const out = mkdtempSync(join(tmpdir(), 'uispace-pack-'))
  execSync(`pnpm pack --pack-destination ${out}`, { cwd: join(repo, 'packages', name), stdio: 'pipe' })
  return [`@uispace/${name}`, `file:${join(out, `uispace-${name}-${V}.tgz`)}`]
}))
const base = { vite: '^7', typescript: '^5', ...own }

const page = (cls) => `<!doctype html><html><head><meta charset="utf-8"><title>t</title></head><body>
<div data-us><button type="button" data-slot="button" data-variant="solid" id="btn">Button</button></div>
<div id="cards"></div>
<script type="module" src="/src/main.ts"></script></body></html>`
const cards = (cls) => `import { defineStatCard } from './stat-card'
defineStatCard()
for (const [id, c] of [['plain', ''], ['styled', ${cls}]] as const) {
  const el = document.createElement('us-stat-card') as any
  el.id = id
  if (c) el.className = c
  Object.assign(el, { label: 'Revenue', value: 48210, previous: 42000, format: 'currency', points: [1, 3, 2, 5, 4, 6] })
  document.getElementById('cards')!.append(el)
}
`

const FW = {
  tailwind: {
    label: 'Tailwind CSS', pkg: 'tailwindcss', without: false,
    deps: { tailwindcss: '^4', '@tailwindcss/vite': '^4' },
    vite: `import tailwindcss from '@tailwindcss/vite'\nexport default { plugins: [tailwindcss()] }`,
    css: `@layer theme, base, uispace-helpers, ui-sdk, uispace, components, utilities;\n@import "tailwindcss";\n@import "@uispace/theme";\n@source "./";`,
    main: `import './app.css'\n` + cards(`'rounded-none'`),
  },
  unocss: {
    label: 'UnoCSS', pkg: 'unocss', without: false,
    deps: { unocss: '^66', '@unocss/preset-wind4': '^66' },
    vite: `import UnoCSS from 'unocss/vite'\nexport default { plugins: [UnoCSS()] }`,
    files: { 'uno.config.ts': `import { defineConfig } from 'unocss'\nimport presetWind4 from '@unocss/preset-wind4'\nexport default defineConfig({ presets: [presetWind4()], content: { pipeline: { include: [/\\.(ts|html)($|\\?)/] } } })` },
    css: `@import "@uispace/theme";`,
    main: `import './app.css'\nimport 'virtual:uno.css'\n` + cards(`'rounded-none'`),
  },
  'unocss-layers': {
    label: 'UnoCSS, with outputToCssLayers', pkg: 'unocss', without: false,
    deps: { unocss: '^66', '@unocss/preset-wind4': '^66' },
    vite: `import UnoCSS from 'unocss/vite'\nexport default { plugins: [UnoCSS()] }`,
    files: { 'uno.config.ts': `import { defineConfig } from 'unocss'\nimport presetWind4 from '@unocss/preset-wind4'\nexport default defineConfig({ presets: [presetWind4()], outputToCssLayers: true, content: { pipeline: { include: [/\\.(ts|html)($|\\?)/] } } })` },
    css: `@layer properties, theme, base, uispace-helpers, ui-sdk, uispace, shortcuts, default;\n@import "@uispace/theme";`,
    main: `import './app.css'\nimport 'virtual:uno.css'\n` + cards(`'rounded-none'`),
  },
  panda: {
    label: 'Panda CSS', pkg: '@pandacss/dev', without: false,
    deps: { '@pandacss/dev': '^2', postcss: '^8' },
    vite: `export default {}`,
    files: {
      'panda.config.ts': `import { defineConfig } from '@pandacss/dev'\nexport default defineConfig({ preflight: true, include: ['./src/**/*.ts'], outdir: 'styled-system' })`,
      'postcss.config.cjs': `module.exports = { plugins: { '@pandacss/dev/postcss': {} } }`,
    },
    pre: 'npx panda codegen',
    css: `@layer reset, base, uispace-helpers, ui-sdk, uispace, tokens, recipes, utilities;\n@import "@uispace/theme";`,
    main: `import './app.css'\nimport { css } from '../styled-system/css'\n` + cards(`css({ borderRadius: '0' })`),
  },
  stylex: {
    label: 'StyleX', pkg: '@stylexjs/stylex', without: false,
    deps: { '@stylexjs/stylex': '^0', '@stylexjs/unplugin': '^0' },
    vite: `import stylex from '@stylexjs/unplugin'\nexport default { plugins: [stylex.vite()] }`,
    css: `@import "@uispace/theme";`,
    main: `import './app.css'\nimport * as stylex from '@stylexjs/stylex'\nconst s = stylex.create({ flat: { borderRadius: 0 } })\n` + cards(`stylex.props(s.flat).className ?? ''`),
  },
  'stylex-layers': {
    label: 'StyleX, with useCSSLayers', pkg: '@stylexjs/stylex', without: false,
    deps: { '@stylexjs/stylex': '^0', '@stylexjs/unplugin': '^0' },
    vite: `import stylex from '@stylexjs/unplugin'\nexport default { plugins: [stylex.vite({ useCSSLayers: { before: ['uispace-helpers', 'ui-sdk', 'uispace'] } })] }`,
    css: `@import "@uispace/theme";`,
    main: `import './app.css'\nimport * as stylex from '@stylexjs/stylex'\nconst s = stylex.create({ flat: { borderRadius: 0 } })\n` + cards(`stylex.props(s.flat).className ?? ''`),
  },
  'vanilla-extract': {
    label: 'vanilla-extract', pkg: '@vanilla-extract/css', without: false,
    deps: { '@vanilla-extract/css': '^1', '@vanilla-extract/vite-plugin': '^5' },
    vite: `import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'\nexport default { plugins: [vanillaExtractPlugin()] }`,
    files: { 'src/card.css.ts': `import { style } from '@vanilla-extract/css'\nexport const flat = style({ borderRadius: 0 })` },
    css: `@import "@uispace/theme";`,
    main: `import './app.css'\nimport { flat } from './card.css'\n` + cards(`flat`),
  },
  'css-modules': {
    label: 'CSS Modules', pkg: 'vite', without: false,
    deps: {},
    vite: `export default {}`,
    files: { 'src/card.module.css': `.flat { border-radius: 0; }` },
    css: `@import "@uispace/theme";`,
    main: `import './app.css'\nimport s from './card.module.css'\n` + cards(`s.flat`),
  },
  bootstrap: {
    label: 'Bootstrap', pkg: 'bootstrap', without: false,
    deps: { bootstrap: '^5' },
    vite: `export default {}`,
    css: `@import "bootstrap/dist/css/bootstrap.css";\n@import "@uispace/theme";\n.flat { border-radius: 0; }`,
    main: `import './app.css'\n` + cards(`'flat'`),
  },
  'tailwind-no-order': {
    label: 'Tailwind CSS, without the layer order', pkg: 'tailwindcss', without: true,
    deps: { tailwindcss: '^4', '@tailwindcss/vite': '^4' },
    vite: `import tailwindcss from '@tailwindcss/vite'\nexport default { plugins: [tailwindcss()] }`,
    css: `@import "tailwindcss";\n@import "@uispace/theme";\n@source "./";`,
    main: `import './app.css'\n` + cards(`'rounded-none'`),
  },
}

const only = process.argv.slice(2).filter((a) => a !== '--local')
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const results = {}
let port = 5300
for (const [name, fw] of Object.entries(FW)) {
  if (only.length && !only.includes(name)) continue
  const dir = join(ROOT, name)
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(join(dir, 'src'), { recursive: true })
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: `t-${name}`, private: true, type: 'module', dependencies: { ...base, ...fw.deps } }, null, 2))
  writeFileSync(join(dir, 'vite.config.ts'), fw.vite)
  writeFileSync(join(dir, 'index.html'), page())
  writeFileSync(join(dir, 'src/app.css'), fw.css)
  writeFileSync(join(dir, 'src/main.ts'), fw.main)
  writeFileSync(join(dir, 'src/env.d.ts'), `declare module '*.module.css' { const c: Record<string, string>; export default c }`)
  copyFileSync(STAT, join(dir, 'src/stat-card.ts'))
  for (const [f, c] of Object.entries(fw.files ?? {})) writeFileSync(join(dir, f), c)
  const sh = (cmd) => execSync(cmd, { cwd: dir, stdio: 'pipe', timeout: 300_000 }).toString()
  try {
    sh('npm install --no-audit --no-fund --loglevel=error')
    if (fw.pre) sh(fw.pre)
    sh('npx vite build')
  } catch (e) {
    results[name] = { error: String(e.stdout ?? '') + String(e.stderr ?? '') }
    console.log(name, 'BUILD FAILED', results[name].error.slice(-1500))
    continue
  }
  const look = async () => {
    let out = {}
    const p = port++
    const child = spawn('npx', ['vite', 'preview', '--port', String(p), '--strictPort'], { cwd: dir, stdio: 'ignore', detached: true })
    await new Promise((r) => setTimeout(r, 2500))
    const tab = await browser.newPage()
    try {
      await tab.goto(`http://127.0.0.1:${p}/`, { waitUntil: 'networkidle0' })
      await new Promise((r) => setTimeout(r, 600))
      out = await tab.evaluate(() => {
        const cs = (sel) => getComputedStyle(document.querySelector(sel))
        const b = cs('#btn')
        return {
          button: { radius: b.borderRadius, padding: b.paddingLeft, bg: b.backgroundColor, height: b.height },
          plain: cs('#plain [data-slot="stat-card"]').borderRadius,
          styled: cs('#styled [data-slot="stat-card"]').borderRadius,
          styledClass: document.querySelector('#styled [data-slot="stat-card"]').className,
        }
      })
      const r = out
      const lock = JSON.parse(readFileSync(join(dir, 'package-lock.json'), 'utf8')).packages
      Object.assign(r, {
        label: fw.label, without: fw.without, version: lock[`node_modules/${fw.pkg}`]?.version,
        // The theme kept: the button is rounded and padded. The class won: the card is square.
        themed: parseFloat(r.button.radius) > 0 && parseFloat(r.button.padding) > 4,
        wins: parseFloat(r.plain) > 0 && parseFloat(r.styled) === 0,
      })
    } catch (e) { out = { error: String(e) } }
    await tab.close()
    try { process.kill(-child.pid) } catch {}
    return out
  }
  results[name] = await look()
  // The same project with the theme's plugin, in the PostCSS config it has or a new one.
  const own = Object.keys(fw.files ?? {}).find((f) => f.startsWith('postcss.config'))
  if (own) writeFileSync(join(dir, own), fw.files[own].replace('plugins: {', "plugins: { '@uispace/theme/postcss': {},"))
  else writeFileSync(join(dir, '.postcssrc.json'), JSON.stringify({ plugins: { '@uispace/theme/postcss': {} } }))
  const size = () => readdirSync(join(dir, 'dist/assets')).filter((f) => f.endsWith('.css')).reduce((n, f) => n + statSync(join(dir, 'dist/assets', f)).size, 0)
  const whole = size()
  try { sh('npx vite build') } catch (e) { console.log(name, 'WITH THE PLUGIN: BUILD FAILED', String(e.stdout ?? '') + String(e.stderr ?? '')) }
  const slim = await look()
  results[name].plugin = size() < whole / 5 && ['themed', 'wins', 'plain', 'styled'].every((k) => slim[k] === results[name][k]) && JSON.stringify(slim.button) === JSON.stringify(results[name].button)
  console.log(`  ${results[name].plugin ? '✓' : '✗'} with the plugin: ${Math.round(whole / 1024)} kB, now ${Math.round(size() / 1024)} kB, ${results[name].plugin ? 'the same look' : `now ${JSON.stringify(slim)}`}`)
  console.log(`${results[name].themed && results[name].wins ? '✓' : '✗'} ${fw.label}: theme ${results[name].themed ? 'kept' : 'lost'}, class ${results[name].wins ? 'wins' : 'loses'} (${results[name].version})`)
  rmSync(dir, { recursive: true, force: true })
}
await browser.close()
const ok = Object.values(results).filter((r) => !r.without).every((r) => r.themed && r.wins) && Object.values(results).every((r) => r.plugin)
console.log(ok ? 'Every setup keeps the theme and lets the class win.' : 'A setup failed.')
if (!only.length) {
  const out = { checked: new Date().toISOString().slice(0, 10), uispace: V, results: Object.fromEntries(Object.entries(results).map(([k, r]) => [k, { label: r.label ?? FW[k].label, pkg: FW[k].pkg, version: r.version, without: r.without, themed: r.themed, wins: r.wins, error: r.error }])) }
  writeFileSync(join(repo, 'apps/site/data/css-frameworks.json'), JSON.stringify(out, null, 2) + '\n')
  console.log('Wrote apps/site/data/css-frameworks.json')
}
process.exit(ok ? 0 : 1)

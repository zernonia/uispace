// Proves the published packages tree-shake, the way an app's bundler sees them.
//   1. Every package is ESM, marks `sideEffects`, and has no un-annotated top-level call in dist
//      (a call a bundler can't prove pure is kept even when nothing uses its result).
//   2. Bundles small apps with esbuild (minified, browser ESM, framework and engine packages
//      external) and fails if importing one thing drags in another: one controller from the root
//      must weigh what it weighs from its subpath, a utility must not bring Motion, and so on.
//   3. Writes the sizes to apps/site/data/bundle.json for the Philosophy and Package sizes pages:
//      the bundles above, each package's npm download and install size, one component with
//      everything it brings (its engines included), and the optional engines on their own.
// Run after `pnpm build`: `pnpm check:shake` (also part of `pnpm release:check`).
import { build, transform } from 'esbuild'
import { readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { gzipSync } from 'node:zlib'
import { packages } from './packages.mjs'

const root = resolve(import.meta.dirname, '..')
const nodePaths = [join(root, 'apps/playground/node_modules'), join(root, 'node_modules')]
const EXTERNAL = ['animejs', '@ui-sdk/core', 'react', 'react-dom', 'vue', 'solid-js', 'solid-js/*', 'svelte', 'svelte/*', '@angular/*', 'three', 'three/*', 'maplibre-gl', '@tiptap/*', 'pdfjs-dist', 'pdfjs-dist/*', 'd3-geo', 'topojson-client', 'qrcode-generator', '@solid-primitives/*', 'tslib']
const failures = []
const fail = (m) => { failures.push(m); console.log(`  ✗ ${m}`) }

// ---------------------------------------------------------------- 1. package shape

const TOP_CALL = /^(export )?(const|let|var) [\w${}, [\]]+ = (new )?[\w$.]+\(/
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))
console.log('Package shape')
for (const p of packages) {
  const j = p.json
  if (j.sideEffects === undefined) fail(`${p.name}: no "sideEffects" field`)
  if (j.name !== '@uispace/theme' && j.type !== 'module') fail(`${p.name}: not "type": "module"`)
  if (j.name === '@uispace/theme') continue
  const dist = join(root, p.dir, 'dist')
  for (const file of walk(dist).filter((f) => /\.m?js$/.test(f))) {
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      if (TOP_CALL.test(line) && !line.includes('__PURE__')) fail(`${file.replace(root + '/', '')}:${i + 1} top-level call without /* @__PURE__ */: ${line.trim().slice(0, 80)}`)
    })
  }
}

// ---------------------------------------------------------------- 2. bundles

async function bundle(code) {
  const r = await build({ stdin: { contents: code, resolveDir: root, loader: 'js' }, bundle: true, minify: true, format: 'esm', platform: 'browser', write: false, nodePaths, external: EXTERNAL, metafile: true, logLevel: 'silent' })
  const out = r.outputFiles[0].contents
  return { bytes: out.length, gzip: gzipSync(out).length, text: r.outputFiles[0].text, modules: Object.keys(r.metafile.inputs).length }
}

// [label, package, code, expectations]
const CASES = [
  ['One component controller', '@uispace/core', `import { createNumberTicker } from '@uispace/core/number-ticker'; console.log(createNumberTicker)`, { same: 'root' }],
  ['The same, from the package root', '@uispace/core', `import { createNumberTicker } from '@uispace/core'; console.log(createNumberTicker)`, { id: 'root', not: ['createDock', 'createToaster', 'createSwipeDeck'] }],
  ['A chart controller', '@uispace/core', `import { createBarChart } from '@uispace/core/bar-chart'; console.log(createBarChart)`, {}],
  ['A block controller', '@uispace/core', `import { createPricingToggle } from '@uispace/core/blocks/pricing-toggle'; console.log(createPricingToggle)`, {}],
  ['One utility', '@uispace/core', `import { createMagicKeys } from '@uispace/core/utils'; console.log(createMagicKeys)`, { not: ['createDark', 'createStoredValue'] }],
  ['Everything in the root', '@uispace/core', `import * as all from '@uispace/core'; console.log(all)`, { whole: true }],
  ['useDark', '@uispace/react', `import { useDark } from '@uispace/react'; console.log(useDark)`, { not: ['createMotion', 'PresenceCtx'] }],
  ['useDark', '@uispace/vue', `import { useDark } from '@uispace/vue'; console.log(useDark)`, { not: ['createMotion', 'Presence'] }],
  ['useDark', '@uispace/svelte', `import { useDark } from '@uispace/svelte'; console.log(useDark)`, { not: ['createMotion'] }],
  ['useDark', '@uispace/solid', `import { useDark } from '@uispace/solid'; console.log(useDark)`, { not: ['createMotion'] }],
  ['Motion', '@uispace/react', `import { Motion } from '@uispace/react'; console.log(Motion)`, {}],
  ['Render helpers', '@uispace/web', `import { attr } from '@uispace/web/render'; console.log(attr)`, {}],
  ['One scene', '@uispace/scenes', `import { createAurora } from '@uispace/scenes/aurora'; console.log(createAurora)`, { same: 'scene-root' }],
  ['The same, from the package root', '@uispace/scenes', `import { createAurora } from '@uispace/scenes'; console.log(createAurora)`, { id: 'scene-root', not: ['createGalaxy', 'createStarfield'] }],
  ['One map', '@uispace/maps', `import { createChoroplethMap } from '@uispace/maps/choropleth-map'; console.log(createChoroplethMap)`, { same: 'map-root' }],
  ['The same, from the package root', '@uispace/maps', `import { createChoroplethMap } from '@uispace/maps'; console.log(createChoroplethMap)`, { id: 'map-root', not: ['createFlowMap', 'createGlobeMap'] }],
  ['Sound for every component', '@uispace/sound', `import { createSound } from '@uispace/sound'; console.log(createSound)`, {}],
]

console.log('\nBundles (esbuild, minified; framework and engine packages external)')
const rows = []
const byId = {}
for (const [label, pkg, code, want] of CASES) {
  const b = await bundle(code)
  rows.push({ label, pkg, code: code.split(';')[0], bytes: b.bytes, gzip: b.gzip, whole: !!want.whole })
  if (want.id) byId[want.id] = b
  for (const n of want.not ?? []) if (b.text.includes(n)) fail(`${pkg} · ${label}: pulled in ${n}`)
  console.log(`  ${(pkg + ' · ' + label).padEnd(52)} ${(b.bytes / 1024).toFixed(1).padStart(6)} kB ${(b.gzip / 1024).toFixed(1).padStart(6)} kB gz`)
}
// A subpath import and the same import from the root must come out the same size.
for (const [label, pkg, , want] of CASES) {
  if (!want.same) continue
  const a = rows.find((r) => r.label === label && r.pkg === pkg)
  const b = byId[want.same]
  if (Math.abs(a.bytes - b.bytes) > 64) fail(`${pkg}: importing from the root costs ${b.bytes - a.bytes} bytes more than the subpath`)
}

// ---------------------------------------------------------------- 3. the stylesheet

console.log('\nStylesheet')
const themeDir = join(root, 'packages/theme/src')
const whole = await build({ entryPoints: [join(themeDir, 'index.css')], bundle: true, minify: true, write: false, nodePaths: [join(root, 'packages/theme/node_modules'), ...nodePaths], logLevel: 'silent' })
const css = whole.outputFiles[0].contents
const files = []
for (const f of readdirSync(themeDir).filter((f) => f.endsWith('.css') && f !== 'index.css')) {
  const { code } = await transform(readFileSync(join(themeDir, f), 'utf8'), { loader: 'css', minify: true, logLevel: 'silent' })
  files.push({ file: f, bytes: code.length, gzip: gzipSync(code).length })
}
console.log(`  @uispace/theme, all of it: ${(css.length / 1024).toFixed(0)} kB, ${(gzipSync(css).length / 1024).toFixed(1)} kB gz`)

// ---------------------------------------------------------------- 4. what people download and run

// Each package as npm serves it (npm pack --dry-run: the tarball and what it unpacks to).
console.log('\nPackages on npm (pack --dry-run)')
const pkgs = packages.map((p) => {
  // A list up to npm 11, an object by package name from npm 12.
  const [r] = Object.values(JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: join(root, p.dir), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })))
  const j = p.json
  const optional = Object.entries(j.peerDependenciesMeta ?? {}).filter(([, v]) => v.optional).map(([k]) => k)
  console.log(`  ${p.name.padEnd(18)} ${(r.size / 1024).toFixed(0).padStart(5)} kB packed ${(r.unpackedSize / 1024).toFixed(0).padStart(6)} kB unpacked ${String(r.entryCount).padStart(5)} files`)
  // What the unpacked files are: code (dist, plus a theme's CSS), docs for agents, the agent skill.
  const parts = { code: 0, docs: 0, skill: 0, other: 0 }
  for (const f of r.files) {
    const top = f.path.split('/')[0]
    parts[top === 'docs' ? 'docs' : top === 'skills' ? 'skill' : top === 'dist' || top === 'src' || f.path.endsWith('.css') ? 'code' : 'other'] += f.size
  }
  return {
    name: p.name, version: j.version, description: j.description ?? '', packed: r.size, unpacked: r.unpackedSize, files: r.entryCount, parts,
    dependencies: Object.keys(j.dependencies ?? {}),
    peers: Object.keys(j.peerDependencies ?? {}).filter((k) => !optional.includes(k)),
    optional,
  }
})

// One component as an app ships it: the generated file plus everything it imports, engines
// included (only the framework itself left out), and the engines a few components add.
const full = async (entry, external) => {
  const r = await build({ entryPoints: [entry], bundle: true, minify: true, format: 'esm', platform: 'browser', write: false, nodePaths, external, jsx: 'automatic', logLevel: 'silent' })
  const out = r.outputFiles[0].contents
  return { bytes: out.length, gzip: gzipSync(out).length }
}
const fromCode = async (code, external = []) => {
  const r = await build({ stdin: { contents: code, resolveDir: root, loader: 'js' }, bundle: true, minify: true, format: 'esm', platform: 'browser', write: false, nodePaths, external, logLevel: 'silent' })
  const out = r.outputFiles[0].contents
  return { bytes: out.length, gzip: gzipSync(out).length }
}
const FRAMEWORK = ['react', 'react-dom', 'react/*', 'vue', 'solid-js', 'solid-js/*', 'svelte', 'svelte/*', '@angular/*', 'tslib']
console.log('\nWhole costs (engines included, the framework left out)')
const costs = []
for (const [label, note, run] of [
  ['Number ticker in React', 'A small one: the generated component and its controller (it counts without anime.js)', () => full(join(root, 'registry/generated/react/number-ticker.tsx'), FRAMEWORK)],
  ['Dock in React', 'A springy one: the component, its controller and the parts of anime.js it animates with', () => full(join(root, 'registry/generated/react/dock.tsx'), FRAMEWORK)],
  ['Swipe deck in React', 'A gesture one: drag, fling and spring from UI SDK and anime.js', () => full(join(root, 'registry/generated/react/swipe-deck.tsx'), FRAMEWORK)],
  ['Dock and swipe deck together', 'Both at once: anime.js and UI SDK are paid for once, then shared', async () => {
    const r = await build({ stdin: { contents: `export * from './registry/generated/react/dock'; export * from './registry/generated/react/swipe-deck'`, resolveDir: root, loader: 'ts' }, bundle: true, minify: true, format: 'esm', platform: 'browser', write: false, nodePaths, external: FRAMEWORK, jsx: 'automatic', logLevel: 'silent' })
    const out = r.outputFiles[0].contents
    return { bytes: out.length, gzip: gzipSync(out).length }
  }],
  ['Dock as a Web Component', 'The springy one again, with no framework at all', () => full(join(root, 'registry/generated/web/dock.ts'), FRAMEWORK)],
  ['anime.js, as uispace uses it', 'animate, spring and the timeline, the parts the controllers import', () => fromCode(`import { animate, createTimeline, spring, utils } from 'animejs'; console.log(animate, createTimeline, spring, utils)`)],
  ['MapLibre GL', 'Loaded only by the five tile maps (an optional peer)', () => fromCode(`import * as m from 'maplibre-gl'; console.log(m)`)],
  ['One WebGL scene', 'Aurora: a shader on raw WebGL, no Three.js', () => fromCode(`import { createAurora } from '@uispace/scenes/aurora'; console.log(createAurora)`, FRAMEWORK)],
]) {
  try {
    const b = await run()
    costs.push({ label, note, bytes: b.bytes, gzip: b.gzip })
    console.log(`  ${label.padEnd(36)} ${(b.bytes / 1024).toFixed(1).padStart(7)} kB ${(b.gzip / 1024).toFixed(1).padStart(6)} kB gz`)
  } catch (e) {
    console.log(`  ${label}: could not bundle (${String(e.message).split('\n')[0]})`)
  }
}

if (failures.length) {
  console.log(`\n${failures.length} problem${failures.length === 1 ? '' : 's'}.`)
  process.exit(1)
}
writeFileSync(join(root, 'apps/site/data/bundle.json'), JSON.stringify({
  bundler: 'esbuild, minified',
  js: rows,
  theme: { bytes: css.length, gzip: gzipSync(css).length, files: files.sort((a, b) => b.gzip - a.gzip) },
  packages: pkgs,
  whole: costs,
}, null, 2) + '\n')
console.log('\nEverything tree-shakes. Sizes written to apps/site/data/bundle.json.')

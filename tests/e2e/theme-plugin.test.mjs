// @uispace/theme/postcss on small projects written to disk (no browser: `pnpm check:picked` compares
// the looks of every component).
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import postcss from 'postcss'

import.meta.glob(['../../packages/theme/postcss.cjs', '../../packages/theme/postcss/*.cjs', '../../scripts/scope-theme.mjs'])

const REPO = new URL('../..', import.meta.url).pathname, HOME = realpathSync(mkdtempSync(join(tmpdir(), 'uispace-plugin-')))
const plugin = createRequire(import.meta.url)('../../packages/theme/postcss.cjs')
const THEME = join(REPO, 'packages/theme/dist/index.css'), full = readFileSync(THEME, 'utf8')
const was = process.cwd()

beforeAll(() => {
  mkdirSync(join(HOME, 'node_modules/@uispace'), { recursive: true })
  mkdirSync(join(HOME, 'node_modules/@ui-sdk'))
  symlinkSync(join(REPO, 'packages/core'), join(HOME, 'node_modules/@uispace/core'))
  for (const f of ['react', 'vue']) symlinkSync(join(REPO, 'apps/playground/node_modules/@ui-sdk', f), join(HOME, 'node_modules/@ui-sdk', f))
})
afterAll(() => { process.chdir(was); rmSync(HOME, { recursive: true, force: true }) })

let n = 0
/** A project with these files; `@name.tsx` is the registry's own. Returns its stylesheet. */
const build = async (files, { options, css = full, from, relative, before } = {}) => {
  const dir = join(HOME, `p${n++}`), app = join(dir, 'app')
  mkdirSync(app, { recursive: true })
  writeFileSync(join(app, 'package.json'), '{}')
  for (const [name, text] of Object.entries(files)) {
    const to = join(dir, name)
    mkdirSync(dirname(to), { recursive: true })
    if (text === true) cpSync(join(REPO, 'registry/generated/react', name.split('/').pop()), to)
    else writeFileSync(to, text)
  }
  before?.(dir)
  process.chdir(app)
  return postcss([plugin(options)]).process(css, { from: relative ?? (from ? join(dir, from) : join(app, 'app.css')) })
}
const rules = (css, name) => (css.match(new RegExp(`data-slot=["']?${name}\\b`, 'g')) ?? []).length

test('keeps a component’s rules, in their order, and drops the others’', async () => {
  const { css, messages } = await build({ 'app/components/uispace/kanban.tsx': true })
  assert.ok(rules(css, 'kanban') > 10 && !rules(css, 'gantt-chart') && css.length < full.length / 10, `${css.length}`)
  const lines = (c) => { const out = []; postcss.parse(c).walkDecls((d) => { out.push(`${d.prop}:${d.value}`) }); return out }
  const all = lines(full)
  let at = 0
  for (const l of lines(css)) { at = all.indexOf(l, at) + 1; assert.ok(at, `out of order: ${l}`) }
  assert.match(css, /--ui-primary/)
  assert.ok(messages.some((m) => m.type === 'dir-dependency' && m.dir.endsWith('components')), 'the folder is watched')
})

test('finds names set in a script, imported by name, and in what a primitive is built from', async () => {
  assert.ok(rules((await build({ 'app/a.ts': "el.dataset.slot = 'kanban'\nimport '@uispace/core/dock'" })).css, 'kanban'))
  const root = (await build({ 'app/a.ts': "import { createDock } from '@uispace/core'" })).css
  assert.ok(rules(root, 'dock') && !rules(root, 'gantt-chart'), 'one name from the main entry is one component')
  assert.ok(rules((await build({ 'app/a.vue': "<script setup>import { DatePicker } from '@ui-sdk/vue/date-picker'</script>" })).css, 'calendar-previous'))
})

test('content reads a shared package, and a stylesheet in one brings its own', async () => {
  const files = { 'app/a.tsx': "import '@uispace/core/dock'", 'ui/package.json': '{}', 'ui/kanban.tsx': true }
  assert.ok(!rules((await build(files)).css, 'kanban'))
  assert.ok(rules((await build(files, { options: { content: ['../ui/**/*.tsx'] } })).css, 'kanban'))
  assert.ok(rules((await build({ ...files, 'ui/globals.css': '' }, { from: 'ui/globals.css' })).css, 'kanban'))
})

test('a workspace package the app depends on is read too, and Turbopack’s relative path', async () => {
  const files = { 'app/a.tsx': "import '@uispace/core/dock'", 'ui/package.json': '{ "name": "@acme/ui" }', 'ui/kanban.tsx': true, 'ui/globals.css': '' }
  const { css } = await build(files, { before: (dir) => {
    writeFileSync(join(dir, 'app/package.json'), '{ "dependencies": { "@acme/ui": "workspace:*" } }')
    mkdirSync(join(dir, 'app/node_modules/@acme'), { recursive: true })
    symlinkSync(join(dir, 'ui'), join(dir, 'app/node_modules/@acme/ui'))
  } })
  assert.ok(rules(css, 'kanban'))
  const loose = await build(files, { relative: '../ui/globals.css' })
  assert.ok(rules(loose.css, 'kanban'))
})

test('safelist keeps a component nothing mentions, with what its controller draws', async () => {
  const { css } = await build({ 'app/a.tsx': "import '@uispace/core/dock'" }, { options: { safelist: ['toaster'] } })
  assert.ok(rules(css, 'toast'))
})

test('nothing found keeps the whole theme, and says so', async () => {
  const r = await build({ 'app/a.tsx': 'export {}' })
  assert.equal(r.css, full)
  assert.match(String(r.warnings()[0]), /No uispace component found/)
})

test('other CSS is left as it is', async () => {
  const mine = '.gantt { color: red }\n@layer uispace { .mine { animation: my-own 1s } }\n@keyframes my-own { to { opacity: 0 } }\n@layer empty {}\n'
  assert.equal((await build({ 'app/a.tsx': "import '@uispace/core/dock'" }, { css: mine })).css, mine)
  assert.ok((await build({ 'app/a.tsx': "import '@uispace/core/dock'" }, { css: full + mine })).css.endsWith(mine))
})

test('an animation used from another stylesheet stays', async () => {
  const name = /@keyframes (us-[\w-]*gantt[\w-]*|[\w-]+)/.exec(full)[1]
  const { css } = await build({ 'app/a.tsx': "import '@uispace/core/dock'", 'app/b.css': `.x { animation: ${name} 1s }` })
  assert.match(css, new RegExp(`@keyframes ${name}\\b`))
})

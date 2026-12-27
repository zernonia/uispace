// The functions in the docs (registry/docs/functions.mjs, {core,map,scene,sound}-functions.mjs) can't drift from the
// code: every example is type-checked, every one that can run without a browser runs (a line ending
// in `// → value` must give that value), and everything core, maps, scenes and sound export is documented.
import { test } from 'vitest'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import functions from '../../registry/docs/functions.mjs'
import core from '../../registry/docs/core-functions.mjs'
import maps from '../../registry/docs/map-functions.mjs'
import scenes from '../../registry/docs/scene-functions.mjs'
import sound from '../../registry/docs/sound-functions.mjs'

import.meta.glob(['../../packages/{core,maps,scenes,sound}/src/**/*.ts', '../../packages/web/src/render.ts', '../../registry/docs/{functions,core-functions,map-functions,scene-functions,sound-functions}.mjs', '../../apps/playground/src/own/*.ts'])

const AsyncFunction = (async () => {}).constructor
const read = (f) => readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')
const PACKAGES = Object.fromEntries(['core', 'maps', 'scenes', 'sound', 'web'].map((p) => [p, { root: new URL(`../../packages/${p}/`, import.meta.url), exports: JSON.parse(read(`packages/${p}/package.json`)).exports }]))
const entry = (id, kind) => {
  const [, pkg, path] = id.match(/^@uispace\/([a-z]+)(.*)$/)
  return new URL(PACKAGES[pkg].exports[`.${path}`][kind], PACKAGES[pkg].root)
}
const load = (id) => import(/* @vite-ignore */ entry(id, 'import').href)

const groups = [...core, ...maps, ...scenes, ...sound]
const own = (name) => read(`apps/playground/src/own/${name}.ts`)
const all = [
  ...Object.entries(functions).flatMap(([slug, list]) => list.map((f) => ({ ...f, slug }))),
  ...groups.flatMap((g) => g.items.map((f) => ({ ...f, slug: g.id, code: f.code ?? own(f.file) }))),
]
for (const { slug, name, code, dom } of all) {
  test(`${slug}: ${name}`, async () => {
    const from = await Promise.all([...new Set([...code.matchAll(/from '(@uispace[^']+)'/g)].map((m) => m[1]))].map(load))
    for (const n of name.split(', ')) assert.ok(from.some((m) => n in m), `${n} is exported from what the example imports`)
    if (dom) return
    let checks = 0
    const js = ts.transpile(code.replace(/^(.*\S)\s+\/\/ → (.*)$/gm, (_, expression, value) => { checks++; return `eq(${expression}, ${value})` }), { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext })
    const body = js.replace(/^import (\{[^}]+\}) from '([^']+)';?/gm, "const $1 = await load('$2')").replace(/^export const /gm, 'const ')
    assert.ok(checks, 'an example shows what it gives')
    await new AsyncFunction('load', 'eq', body)(load, (a, b) => assert.deepEqual(a, b))
  })
}

test('every example type-checks', () => {
  const dir = fileURLToPath(new URL('../../apps/playground/src/__docs__/', import.meta.url))
  const files = new Map(all.map((f, i) => [`${dir}${i}-${f.slug}.ts`, `${f.code}\nexport {}\n`]))
  for (const g of groups) if (g.file) files.set(`${dir}${g.file}.ts`, own(g.file))
  const paths = { 'maplibre-gl/dist/maplibre-gl.css': [`${dir}css.d.ts`] }
  files.set(`${dir}css.d.ts`, 'export {}\n')
  for (const [p, { root, exports }] of Object.entries(PACKAGES)) {
    for (const k of Object.keys(exports)) if (exports[k].types) paths[`@uispace/${p}${k.slice(1)}`] = [fileURLToPath(new URL(exports[k].types, root))]
  }
  const options = { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, strict: true, noImplicitAny: false, skipLibCheck: true, noEmit: true, types: [], paths }
  const host = ts.createCompilerHost(options)
  const { getSourceFile, fileExists, readFile } = host
  host.getSourceFile = (f, v) => (files.has(f) ? ts.createSourceFile(f, files.get(f), v) : getSourceFile.call(host, f, v))
  host.fileExists = (f) => files.has(f) || fileExists.call(host, f)
  host.readFile = (f) => files.get(f) ?? readFile.call(host, f)
  const found = ts.getPreEmitDiagnostics(ts.createProgram([...files.keys()], options, host)).filter((d) => files.has(d.file?.fileName))
  assert.deepEqual(found.map((d) => `${d.file.fileName.replace(dir, '')}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ').slice(0, 200)}`), [])
}, 60_000)

// Controllers (`create…`) have their reference from their source (scripts/controllers.mjs), the
// utilities and `createSound` their own pages, and Persona's styles are named in its docs.
test('everything exported is documented', async () => {
  const named = new Set(all.flatMap((f) => f.name.split(', ')))
  const pages = ['utils-data', 'docs-agents', 'docs-utils', 'docs-sound'].map((f) => read(`apps/site/src/${f}.ts`)).join('')
  const persona = read('registry/docs/ui-5.mjs')
  const controllers = JSON.stringify(JSON.parse(read('apps/site/data/controllers.json')))
  const missing = new Set()
  for (const [p, { root, exports }] of Object.entries(PACKAGES)) {
    for (const id of Object.keys(exports)) {
      // Web's other files are the generated components' runtime: Motion and the utilities.
      if (!exports[id].import?.endsWith('.js') || (p === 'web' && id !== './render')) continue
      for (const n of Object.keys(await import(/* @vite-ignore */ new URL(exports[id].import, root).href))) {
        const mentioned = (word) => new RegExp(`\\b${word}\\b`).test(pages)
        if (named.has(n) || controllers.includes(`"${n}"`) || mentioned(n) || mentioned(n.replace(/^create/, 'use'))) continue
        if (id === './persona-styles' && new RegExp(`[\`']${n}[\`']`).test(persona)) continue
        missing.add(`${n} (@uispace/${p}${id.slice(1)})`)
      }
    }
  }
  assert.deepEqual([...missing], [], 'add it to registry/docs')
})

test('the pages print the files they run', () => {
  const printed = JSON.parse(read('apps/site/data/own.json'))
  for (const [name, code] of Object.entries(printed)) assert.equal(code, own(name).trimEnd(), 'run `pnpm site-data`')
})

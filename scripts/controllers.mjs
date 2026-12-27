// The controllers' reference, read from their TypeScript source: what each `create…` gives back
// (its actions and its state), with the comments written there. Writes apps/site/data/controllers.json,
// which docs.mjs puts in every component's API Reference, its Markdown and the packaged agent docs.
//
//   node scripts/controllers.mjs   (part of `pnpm site-data`)
import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'
import texts from '../registry/docs/controllers.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const specs = []
for (const dir of readdirSync(join(root, 'registry'), { withFileTypes: true })) {
  const file = join(root, 'registry', dir.name, `${dir.name}.spec.mjs`)
  if (!dir.isDirectory() || !existsSync(file)) continue
  const spec = (await import(pathToFileURL(file).href)).default
  if (spec?.controller?.from) specs.push(spec)
}
const SRC = { core: ['', 'components/', 'blocks/', 'gestures/'], maps: ['', 'blocks/'], scenes: ['', 'three/', 'webgl/'] }
const sourceOf = (from) => {
  const [, pkg, path = 'index'] = from.match(/^@uispace\/([a-z]+)(?:\/(.+))?$/) ?? []
  return (SRC[pkg] ?? []).map((d) => join(root, 'packages', pkg, 'src', d, `${path}.ts`)).find(existsSync)
}
const files = new Map(specs.map((s) => [s.slug, sourceOf(s.controller.from)]))
const program = ts.createProgram([...new Set([...files.values()].filter(Boolean))], { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, strict: true, skipLibCheck: true, noEmit: true, lib: ['lib.esnext.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'], types: [] })
const checker = program.getTypeChecker()
const F = ts.TypeFormatFlags
const LIFE = new Set(['getState', 'subscribe', 'set', 'mount', 'destroy', 'setOptions', 'unmount'])
const print = (type, node) => checker.typeToString(type, node, F.NoTruncation | F.UseAliasDefinedOutsideCurrentScope | F.WriteArrowStyleSignature).replace(/import\("[^"]+"\)\./g, '').replace(/"/g, "'")
const said = (s) => ts.displayPartsToString(s.getDocumentationComment(checker)).replace(/\s+/g, ' ').trim()

// A long object type as its field names: the whole of it is a hover away in an editor.
const short = (type, node) => {
  const full = print(type, node)
  if (full.length <= 90) return full
  const item = checker.isArrayType(type) ? checker.getTypeArguments(type)[0] : type
  const keys = item.isUnion() || checker.isArrayType(item) ? [] : checker.getPropertiesOfType(item).map((p) => p.name)
  if (!keys.length || keys.length > 60) return `${full.slice(0, 84)}…`
  return `{ ${keys.slice(0, 8).join(', ')}${keys.length > 8 ? ', …' : ''} }${item === type ? '' : '[]'}`
}

const out = {}, missing = []
for (const spec of specs) {
  const file = files.get(spec.slug), source = file && program.getSourceFile(file)
  const symbol = source && checker.getExportsOfModule(checker.getSymbolAtLocation(source)).find((s) => s.name === spec.controller.create)
  if (!symbol) { missing.push(`${spec.slug} (${spec.controller.from})`); continue }
  const node = symbol.valueDeclaration ?? source
  const signature = checker.getTypeOfSymbolAtLocation(symbol, node).getCallSignatures()[0]
  const members = checker.getPropertiesOfType(signature.getReturnType())
  const props = new Set(spec.props.flatMap((p) => [p.sync, `set${p.name[0].toUpperCase()}${p.name.slice(1)}`]).filter(Boolean))
  const agent = spec.agent?.actions && !Array.isArray(spec.agent.actions) ? spec.agent.actions : {}
  const actions = [], setters = []
  for (const m of members) {
    const type = checker.getTypeOfSymbolAtLocation(m, node), call = type.getCallSignatures()[0]
    if (!call || LIFE.has(m.name)) continue
    if (/^(on|handle)[A-Z]/.test(m.name)) continue // glue for nested parts
    if (props.has(m.name) || /^setOn[A-Z]/.test(m.name)) { setters.push(m.name); continue }
    if (/^set[A-Z]/.test(m.name) && !said(m) && !agent[m.name] && texts[spec.slug]?.[m.name] === undefined) { setters.push(m.name); continue }
    if (texts[spec.slug]?.[m.name] === false) continue
    actions.push({ name: m.name, sig: print(type, node), text: said(m) || agent[m.name] || texts[spec.slug]?.[m.name] || '' })
  }
  const get = members.find((m) => m.name === 'getState')
  const state = get ? checker.getPropertiesOfType(checker.getTypeOfSymbolAtLocation(get, node).getCallSignatures()[0].getReturnType()).map((p) => ({ name: p.name, type: short(checker.getTypeOfSymbolAtLocation(p, node), node), text: said(p) })) : []
  const life = members.filter((m) => m.name === 'mount' || m.name === 'destroy').map((m) => m.name)
  out[spec.slug] = { life, create: spec.controller.create, from: spec.controller.from, setters, actions, state }
}
if (missing.length) console.log('No source found for', missing.join(', '))
writeFileSync(join(root, 'apps/site/data/controllers.json'), `${JSON.stringify(out, null, 1)}\n`)
for (const [slug, c] of Object.entries(out)) for (const a of c.actions) if (!a.text) console.log(`No words for ${slug}.${a.name}: add a comment in its source, or registry/docs/controllers.mjs`)
const all = Object.values(out)
console.log(`controllers.json: ${all.length} controllers, ${all.flatMap((c) => c.actions).length} actions (${all.flatMap((c) => c.actions).filter((a) => !a.text).length} without a comment), ${all.flatMap((c) => c.state).length} state fields`)

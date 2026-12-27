// Everything a component page shows beyond the catalogue entry. Written content (intro,
// accessibility, demos, FAQ, prop notes, pairings) comes from registry/docs; the rest is
// derived here at build time so it can never drift from the code:
//   - anatomy: the data-slot tree of the spec template (or the UI SDK parts in an example)
//   - data attributes and ARIA states: from the template and the controller
//   - CSS variables: from the template, the controller and the theme stylesheets
//   - usage and installation: per framework, from the spec
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '../..')
const FWS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
const EXT = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
// The primitives' other UI SDK examples, as demos (scripts/extract-examples.mjs).
const sdkDemos = JSON.parse(readFileSync(new URL('../playground/src/components/demos.json', import.meta.url), 'utf8'))
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '')
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const uniq = (a) => [...new Set(a)]

// ---------------------------------------------------------------- anatomy (spec templates)

/** The data-slot tree: plain wrappers fold away; lists, conditions and user slots are marked. */
function slotTree(node, flags = {}) {
  if (!node || typeof node === 'string') return []
  if (node.t === 'text') return []
  if (node.t === 'each') return slotTree(node.body, { ...flags, repeat: true })
  if (node.t === 'if') return [...node.then, ...node.else].flatMap((n) => slotTree(n, { ...flags, cond: true }))
  if (node.t === 'slot') return [{ user: node.name, arg: !!node.arg, ...flags, children: node.fallback.flatMap((n) => slotTree(n)) }]
  // Another component used inside this one: its root part, which has an anatomy of its own.
  if (node.t === 'use') return [{ slot: node.component.template.props['data-slot'], tag: node.component.template.tag, ...flags, children: [] }]
  const kids = node.children.flatMap((n) => slotTree(n))
  // A UI SDK primitive part: named by data-part (UI SDK owns its data-slot), drawn as its component.
  if (node.t === 'prim') return node.props['data-part'] ? [{ slot: node.props['data-part'], tag: node.name, part: true, ...flags, children: kids }] : kids.map((k) => ({ ...flags, ...k }))
  const name = node.props['data-slot']
  if (!name) return kids.map((k) => ({ ...flags, ...k }))
  return [{ slot: name, tag: node.tag, ...flags, children: kids }]
}

// Identical siblings (three buttons) become one node with a count.
function dedupe(list) {
  const out = []
  for (const n of list) {
    const node = { ...n, children: dedupe(n.children ?? []) }
    const key = JSON.stringify({ ...node, count: 0 })
    const prev = out.find((o) => JSON.stringify({ ...o, count: 0 }) === key)
    if (prev) prev.count = (prev.count ?? 1) + 1
    else out.push(node)
  }
  return out
}

function anatomyCode(nodes, depth = 0) {
  const pad = '  '.repeat(depth)
  return nodes
    .map((n) => {
      if (n.user) return `${pad}<!-- ${n.user === 'default' ? 'your content' : `your ${n.user} slot`}${n.arg ? ' (receives the item)' : ''} -->`
      const notes = [n.repeat && 'one per item', n.cond && 'when shown', n.count > 1 && `×${n.count}`].filter(Boolean)
      const open = `${pad}<${n.tag} ${n.part ? 'data-part' : 'data-slot'}="${n.slot}">${notes.length ? ` <!-- ${notes.join(', ')} -->` : ''}`
      return n.children.length ? `${open}\n${anatomyCode(n.children, depth + 1)}\n${pad}</${n.tag}>` : `${open.replace('>', ' />').replace(' /> <!--', ' /> <!--')}`
    })
    .join('\n')
}

// ---------------------------------------------------------------- anatomy (UI SDK examples)

/** UI SDK parts as used in an example, by framework convention. */
function partsTree(src, fw) {
  const names = new Set()
  if (fw !== 'angular' && fw !== 'web') {
    for (const m of src.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']@ui-sdk\/[\w-]+\/[\w-]+["']/g)) for (const n of m[1].split(',')) n.trim() && names.add(n.trim().replace(/^type\s+/, ''))
  }
  const isPart = (tag, attrs) => (fw === 'web' ? tag.startsWith('ui-') : fw === 'angular' ? /\bui[A-Z]\w*/.test(attrs) : names.has(tag))
  const label = (tag, attrs) => (fw === 'angular' ? `<${tag} ${attrs.match(/\bui[A-Z]\w*/)[0]}>` : tag)
  const rootNodes = []
  const stack = [{ children: rootNodes, part: false }]
  const markup = fw === 'vue' ? src.slice(src.indexOf('<template')) : fw === 'svelte' ? src.replace(/<script[\s\S]*?<\/script>/, '') : src
  for (const m of markup.matchAll(/<(\/?)([A-Za-z][\w.-]*)([^<>]*?)(\/?)>/g)) {
    const [, closing, tag, attrs, self] = m
    if (closing) {
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break }
      continue
    }
    const part = isPart(tag, attrs)
    const node = { tag, part, label: part ? label(tag, attrs) : null, children: [] }
    stack.at(-1).children.push(node)
    if (!self && !/^(img|input|br|hr|meta|link)$/i.test(tag)) stack.push(node)
  }
  const fold = (list) => list.flatMap((n) => (n.part ? [{ part: n.label, children: fold(n.children) }] : fold(n.children)))
  const dedupeParts = (list) => {
    const out = []
    for (const n of list) {
      const node = { part: n.part, children: dedupeParts(n.children) }
      const key = JSON.stringify(node)
      if (!out.some((o) => JSON.stringify({ part: o.part, children: o.children }) === key)) out.push(node)
    }
    return out
  }
  return dedupeParts(fold(rootNodes))
}

function partsCode(nodes, fw, depth = 0) {
  const pad = '  '.repeat(depth)
  return nodes
    .map((n) => {
      if (fw === 'angular') {
        const tag = n.part.match(/^<(\S+)/)[1]
        return n.children.length ? `${pad}${n.part}\n${partsCode(n.children, fw, depth + 1)}\n${pad}</${tag}>` : `${pad}${n.part}</${tag}>`
      }
      return n.children.length ? `${pad}<${n.part}>\n${partsCode(n.children, fw, depth + 1)}\n${pad}</${n.part}>` : `${pad}<${n.part} />`
    })
    .join('\n')
}

const sdkImports = (src) => [...src.matchAll(/import\s*(?:\{[^}]*\}\s*from\s*)?["']@ui-sdk\/[^"']+["']/g)].map((m) => m[0].replace(/\s*\n\s*/g, ' ').replace(/\{ /, '{ ').replace(/,\s*\}/, ' }'))

// ---------------------------------------------------------------- data attributes

function literals(expr) {
  const lits = uniq([...expr.matchAll(/'([^']*)'/g)].map((m) => m[1]))
  if (/\?\s*''\s*:\s*undefined/.test(expr) || /\?\s*undefined\s*:\s*''/.test(expr)) return ['present']
  return lits.filter((l) => l !== '').map((l) => `"${l}"`)
}

function dataAttributes(template, controllerSrc) {
  const rows = []
  const visit = (node, part) => {
    if (!node || typeof node === 'string') return
    if (node.t === 'each') return visit(node.body, part)
    if (node.t === 'if') return [...node.then, ...node.else].forEach((n) => visit(n, part))
    if (node.t === 'slot') return node.fallback.forEach((n) => visit(n, part))
    if (node.t !== 'el') return
    const slotName = node.props['data-slot'] ?? part
    for (const [k, v] of Object.entries(node.props)) {
      const bound = k.startsWith(':')
      const name = bound ? k.slice(1) : k
      if (!/^(data-|aria-)/.test(name) || name === 'data-slot' || /^aria-(label|labelledby|describedby|controls|hidden|live|roledescription)$/.test(name)) continue
      const values = bound ? literals(v) : [v === '' ? 'present' : `"${v}"`]
      rows.push({ attr: name, part: slotName, values: values.length ? values : ['dynamic'] })
    }
    node.children.forEach((n) => visit(n, slotName))
  }
  visit(template, '')
  // Attributes the controller sets on the DOM itself.
  for (const m of controllerSrc.matchAll(/(?:toggleAttribute|setAttribute|removeAttribute)\(\s*'(data-[\w-]+)'/g)) rows.push({ attr: m[1], part: '', values: ['present'], controller: true })
  for (const m of controllerSrc.matchAll(/\.dataset\.(\w+)\s*=/g)) rows.push({ attr: `data-${kebab(m[1])}`, part: '', values: ['dynamic'], controller: true })
  const merged = []
  for (const r of rows) {
    const prev = merged.find((m) => m.attr === r.attr && (m.part === r.part || !r.part || !m.part))
    if (prev) {
      prev.values = uniq([...prev.values, ...r.values].filter((v) => v !== 'dynamic' || prev.values.length + r.values.length === 1))
      prev.part ||= r.part
    } else merged.push({ ...r })
  }
  return merged.filter((r) => r.attr !== 'data-id' || r.part).map(({ controller, ...r }) => r)
}

// ---------------------------------------------------------------- CSS variables

function cssBlocks(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const out = []
  const stack = []
  let buf = ''
  for (const ch of css) {
    if (ch === '{') {
      stack.push(buf.trim())
      buf = ''
    } else if (ch === '}') {
      if (buf.trim()) out.push({ chain: [...stack], decl: buf.trim() })
      stack.pop()
      buf = ''
    } else if (ch === ';') {
      out.push({ chain: [...stack], decl: buf.trim() })
      buf = ''
    } else buf += ch
  }
  return out
}

let THEME
const themeDecls = () =>
  (THEME ??= [
    ...readdirSync(join(root, 'packages/theme/src')).filter((f) => f.endsWith('.css')).map((f) => read(join(root, 'packages/theme/src', f))),
    read(join(root, 'packages/scenes/src/styles.css')),
    read(join(root, 'packages/pro/src/styles.css')),
  ].flatMap(cssBlocks))

const typeOf = (v = '') => {
  v = v.trim()
  if (!v) return 'value'
  if (/^-?[\d.]+deg$/.test(v) || /turn$/.test(v)) return 'angle'
  if (/^-?[\d.]+(px|rem|em|vh|vw)$/.test(v) || /^calc\(/.test(v)) return 'length'
  if (/^-?[\d.]+%$/.test(v)) return 'percentage'
  if (/^-?[\d.]+$/.test(v)) return 'number'
  if (/^(#|rgb|hsl|oklch|oklab|color-mix|var\(--ui-(primary|foreground|background|muted|border))/.test(v)) return 'color'
  if (/ms$|s$/.test(v) && /^[\d.]+m?s$/.test(v)) return 'time'
  if (/^url\(/.test(v)) return 'image'
  return 'value'
}

function cssVariables(parts, template, controllerSrc) {
  const vars = new Map()
  const add = (name, info) => {
    if (/^--(ui|uv|tw|sh)-/.test(name) || name === '--accent') return
    const prev = vars.get(name)
    vars.set(name, { name, part: prev?.part || info.part || '', default: prev?.default || info.default || '', type: prev?.type && prev.type !== 'value' ? prev.type : info.type || typeOf(info.default), setBy: prev?.setBy === 'component' ? 'component' : info.setBy ?? prev?.setBy ?? 'you' })
  }
  const visit = (node, part) => {
    if (!node || typeof node === 'string') return
    if (node.t === 'each') return visit(node.body, part)
    if (node.t === 'if') return [...node.then, ...node.else].forEach((n) => visit(n, part))
    if (node.t === 'slot') return node.fallback.forEach((n) => visit(n, part))
    if (node.t !== 'el') return
    const p = node.props['data-slot'] ?? part
    for (const k of Object.keys(node.props)) if (k.startsWith('--')) add(k, { part: p, setBy: 'component', type: 'value' })
    node.children.forEach((n) => visit(n, p))
  }
  if (template) visit(template, '')
  for (const m of controllerSrc.matchAll(/setProperty\(\s*['`](--[\w-]+)['`]/g)) add(m[1], { setBy: 'component' })
  for (const { chain, decl } of themeDecls()) {
    const joined = chain.join(' ')
    const hit = [...joined.matchAll(/data-slot="([\w-]+)"/g)].map((m) => m[1]).find((s) => parts.has(s))
    if (!hit || chain.some((c) => c.startsWith('@property'))) continue
    const def = decl.match(/^(--[\w-]+)\s*:\s*([\s\S]+)$/)
    if (def) add(def[1], { part: hit, default: def[2].trim().slice(0, 40) })
    for (const m of decl.matchAll(/var\((--[\w-]+)(?:\s*,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g)) add(m[1], { part: hit, default: m[2]?.trim() })
  }
  // Only variables this component owns: named after it or one of its parts, or set by it.
  const names = [...parts].map((p) => p.split('-')[0])
  return [...vars.values()].filter((v) => v.setBy === 'component' || [...parts].some((p) => v.name.startsWith(`--${p}`)) || names.some((n) => v.name.startsWith(`--${n}-`)))
}

// ---------------------------------------------------------------- props from the spec source

function specComments(src) {
  const notes = {}
  const lines = src.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/\{\s*name:\s*'(\w+)'/)
    if (!m) continue
    const comment = []
    for (let j = i - 1; j >= 0 && /^\s*\/\//.test(lines[j]); j--) comment.unshift(lines[j].replace(/^\s*\/\/\s?/, ''))
    if (comment.length) notes[m[1]] = comment.join(' ')
  }
  return notes
}

// ---------------------------------------------------------------- usage per framework

const placeholder = (p) => (p.type.endsWith('[]') ? p.name : p.type === 'string' ? `'…'` : p.type === 'string | Blob' ? `'/voice-note.mp3'` : p.type.startsWith('string |') ? `'/guide.pdf'` : p.type === 'number' ? '1' : p.type === 'boolean' ? 'true' : p.name)

// Usage that compiles when pasted: a required list prop gets a short sample of the demo's own data
// (the playground's items.ts, evaluated once), typed with the component's own type.
let itemsValues
async function demoItems() {
  if (itemsValues) return itemsValues
  const { buildSync } = await import('esbuild')
  const out = buildSync({ entryPoints: [join(root, 'apps/playground/src/animated/items.ts')], bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent' })
  itemsValues = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`)
  return itemsValues
}
const IDENT = /^[A-Za-z_$][\w$]*$/
function literal(v, depth = 0) {
  if (v === null || typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (typeof v === 'string' && v.length > 160) v = v.slice(0, v.lastIndexOf('\n', 160) > 40 ? v.lastIndexOf('\n', 160) : 160) + (v.includes('\n') ? '\n…' : '…')
  if (typeof v === 'string') return `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
  if (typeof v === 'undefined' || typeof v === 'function' || typeof v === 'symbol' || typeof v === 'bigint') return undefined
  const pad = '  '.repeat(depth + 1), end = '  '.repeat(depth)
  if (Array.isArray(v)) {
    const items = v.slice(0, depth ? 8 : 4).map((x) => literal(x, depth + 1))
    if (items.some((x) => x === undefined)) return undefined
    const flat = `[${items.join(', ')}]`
    return flat.length < 72 && !flat.includes('\n') ? flat : `[\n${items.map((x) => pad + x).join(',\n')},\n${end}]`
  }
  const entries = []
  for (const [k, x] of Object.entries(v)) {
    if (x === undefined) continue
    const lit = literal(x, depth + 1)
    if (lit === undefined) return undefined
    entries.push(`${IDENT.test(k) ? k : literal(k)}: ${lit}`)
  }
  const flat = `{ ${entries.join(', ')} }`
  return flat.length < 72 && !flat.includes('\n') ? flat : `{\n${entries.map((x) => pad + x).join(',\n')},\n${end}}`
}
// A demo prop is a template-safe expression over items.ts's exports: `trafficRows`, `sparkSets[0]`, `['7', '8']`.
function evaluate(expr, items) {
  if (!expr) return undefined
  try {
    const names = Object.keys(items).filter((k) => IDENT.test(k))
    return Function(...names, `'use strict'; return (${expr})`)(...names.map((k) => items[k]))
  } catch {
    return undefined
  }
}
const PLAIN = new Set(['string', 'number', 'boolean'])
const ATLAS = { worldAtlas: 'countries-110m', worldLand: 'land-110m' }
/** `{ name, type, element, list, value, imports }` for each required prop a placeholder can't stand
 *  in for (lists, objects): a demo sample, world-atlas for map shapes, or an empty one. */
async function samples(spec) {
  const props = spec.props.filter((p) => !p.optional && (p.type.endsWith('[]') || !(PLAIN.has(p.type) || /^'/.test(p.type))))
  if (!props.length) return []
  const items = await demoItems()
  return props.map((p) => {
    const list = p.type.endsWith('[]')
    let expr = spec.demo?.props?.[p.name]
    if (expr && spec.demo?.state?.[expr]) expr = spec.demo.state[expr]
    const d = { name: p.name, type: p.type, element: list ? p.type.slice(0, -2) : p.type, list, imports: [] }
    if (p.type === 'GeoInput') {
      const file = ATLAS[expr] ?? 'countries-110m'
      const id = file.startsWith('land') ? 'land' : 'countries'
      return { ...d, imports: [`// npm i world-atlas`, `import ${id} from 'world-atlas/${file}.json'`], value: `${id} as unknown as GeoInput` }
    }
    const raw = evaluate(expr, items)
    if (list) return { ...d, value: (Array.isArray(raw) && literal(raw)) || '[]' }
    // An object (a record, a screen, an order): the demo's whole, or its first few keys for a record.
    const record = p.type.startsWith('Record<')
    const value = raw && typeof raw === 'object' && !Array.isArray(raw) && literal(record ? Object.fromEntries(Object.entries(raw).slice(0, 4)) : raw)
    return value ? { ...d, value } : null
  }).filter(Boolean)
}
const withSource = (list, spec, pro) => Object.assign(list, { source: read(join(root, pro ? 'registry/pro/generated/react' : 'registry/generated/react', `${spec.slug}.tsx`)) })

function usage(spec, kind, data = []) {
  const N = spec.name
  const slug = spec.slug
  const required = spec.props.filter((p) => !p.optional)
  const ev = spec.events[0]
  const hasDefault = spec.slots.some((s) => s.name === 'default')
  const inner = kind === 'three' || kind === 'webgl' ? '<h2>Your content</h2>' : hasDefault ? '…' : ''
  const path = `./components/uispace/${slug}`
  // Types named like identifiers (ChartRow), not string[] or inline object types, come from core.
  // Each type from the module the generated component takes it from (core/<slug>, core/blocks/<slug>…).
  const from = new Map()
  for (const m of (data.source ?? '').matchAll(/import\s*\{([^}]*)\}\s*from\s*'([^']+)'/g)) for (const t of m[1].split(',')) from.set(t.trim().replace(/^type\s+/, ''), m[2])
  const BUILTIN = new Set(['Record', 'Array', 'Partial', 'Readonly', 'Date', 'Map', 'Set', 'Promise'])
  const named = [...new Set(data.flatMap((d) => d.type.match(/\b[A-Z]\w*/g) ?? []))].filter((t) => !BUILTIN.has(t))
  const groups = new Map()
  for (const t of named) { const mod = from.get(t) ?? `@uispace/core/${slug}`; groups.set(mod, [...(groups.get(mod) ?? []), t]) }
  const typeImport = [...groups].map(([mod, ts]) => `\nimport type { ${ts.join(', ')} } from '${mod}'`).join('') + data.flatMap((d) => d.imports).map((l) => `\n${l}`).join('')
  const typeOf = (d) => (!d.list || IDENT.test(d.element) ? d.type : `(${d.element})[]`)
  const consts = (ind) => data.map((d) => `${ind}const ${d.name}: ${typeOf(d)} = ${d.value.replace(/\n/g, '\n' + ind)}\n`).join('') + (data.length ? '\n' : '')
  const jsx = (solid) => {
    const attrs = [...required.map((p) => `${p.name}={${placeholder(p).replace(/^'(.*)'$/, "'$1'")}}`), ...(ev ? [`on${cap(ev.name)}={(e) => console.log(e)}`] : [])]
    return `import { ${N} } from '${path}'${typeImport}\n\n${consts('')}<${N}${attrs.length ? ' ' + attrs.join(' ') : ''}${inner ? `>\n  ${inner}\n</${N}>` : ' />'}`
  }
  const vueAttrs = [...required.map((p) => `:${kebab(p.name)}="${placeholder(p).replace(/'/g, "'")}"`), ...(ev ? [`@${kebab(ev.name)}="(e) => console.log(e)"`] : [])]
  const svelteAttrs = [...required.map((p) => `${p.name}={${placeholder(p)}}`), ...(ev ? [`on${ev.name.toLowerCase()}={(e) => console.log(e)}`] : [])]
  const ngAttrs = [...required.map((p) => `[${p.name}]="${placeholder(p).replace(/'/g, "'")}"`), ...(ev ? [`(${ev.name})="log($event)"`] : [])]
  const tag = (t, attrs) => `<${t}${attrs.length ? ' ' + attrs.join(' ') : ''}${inner ? `>\n  ${inner}\n</${t}>` : t.startsWith('us-') ? `></${t}>` : ' />'}`
  return {
    react: jsx(false),
    solid: jsx(true),
    vue: `<script setup lang="ts">\nimport ${N} from '${path}.vue'${typeImport}\n${data.length ? '\n' + consts('').trimEnd() + '\n' : ''}</script>\n\n<template>\n  ${tag(N, vueAttrs).replace(/\n/g, '\n  ')}\n</template>`,
    svelte: `<script lang="ts">\n  import ${N} from '${path}.svelte'${typeImport.replace(/\n/g, '\n  ')}\n${data.length ? '\n' + consts('  ').trimEnd() + '\n' : ''}</script>\n\n${tag(N, svelteAttrs)}`,
    angular: `import { ${N} } from '${path}'${typeImport}\n\n@Component({\n  imports: [${N}],\n  template: \`\n    ${tag(`us-${slug}`, ngAttrs).replace(/\n/g, '\n    ')}\n  \`,\n})${data.length ? `\nexport class Example {\n${data.map((d) => `  ${d.name}: ${typeOf(d)} = ${d.value.replace(/\n/g, '\n  ')}`).join('\n')}\n}` : ''}`,
    web: `import { define${N} } from '${path}'${typeImport}\n\n${consts('')}define${N}()\nconst el = document.createElement('us-${slug}')\n${required.map((p) => `el.${p.name} = ${placeholder(p)}`).join('\n')}${required.length ? '\n' : ''}${ev ? `el.addEventListener('${ev.name.toLowerCase()}', (e) => console.log(e.detail))\n` : ''}document.body.append(el)`,
  }
}

// A component that also comes as parts: each part, and how to compose them in each framework,
// from the spec's `parts.example` layout (part names, { part, text }, { part, children }).
const partAttrs = (fw, attrs = {}) => Object.entries(attrs).map(([k, v]) => (v === true ? ({ svelte: `${k}={true}`, angular: `[${k}]="true"` }[fw] ?? k) : `${k}="${v}"`)).map((a) => ` ${a}`).join('')
function partsDocs(spec) {
  if (!spec?.parts) return null
  const N = spec.name, slug = spec.slug
  const ev = spec.events[0]
  const kebabPart = (p) => `${slug}-${kebab(p)}`
  const layout = spec.parts.example ?? spec.parts.list.map((p) => p.name)
  const walk = (n) => (typeof n === 'string' ? (spec.parts.list.some((p) => p.name === n) ? [n] : []) : [...(n.part ? [n.part] : []), ...(n.children ?? []).flatMap(walk)])
  const names = ['Root', ...new Set(layout.flatMap(walk))]
  const tagOf = (fw, p) => (fw === 'angular' || fw === 'web' ? `us-${kebabPart(p)}` : `${N}${p}`)
  const node = (fw, n) => {
    const close = fw === 'angular' || fw === 'web'
    if (typeof n === 'string' && !spec.parts.list.some((p) => p.name === n)) return n
    if (n.tag) return `<${n.tag}${n.class ? ` ${fw === 'react' ? 'className' : 'class'}="${n.class}"` : ''}>${n.children.map((c) => node(fw, c)).join('')}</${n.tag}>`
    if (typeof n === 'string') return close ? `<${tagOf(fw, n)}></${tagOf(fw, n)}>` : `<${tagOf(fw, n)} />`
    const t = tagOf(fw, n.part)
    if (!n.children && !n.text) return close ? `<${t}${partAttrs(fw, n.attrs)}></${t}>` : `<${t}${partAttrs(fw, n.attrs)} />`
    return `<${t}${partAttrs(fw, n.attrs)}>${n.children ? `\n${n.children.map((c) => `  ${node(fw, c).replace(/\n/g, '\n  ')}`).join('\n')}\n` : n.text ?? ''}</${t}>`
  }
  const tree = (fw, attrs) => `<${tagOf(fw, 'Root')}${attrs ? ' ' + attrs : ''}>\n${layout.map((n) => `  ${node(fw, n).replace(/\n/g, '\n  ')}`).join('\n')}\n</${tagOf(fw, 'Root')}>`
  const path = `./components/uispace/${slug}-parts`
  const list = names.length > 3 ? `\n  ${names.map((n) => `${N}${n}`).join(',\n  ')},\n` : ` ${names.map((n) => `${N}${n}`).join(', ')} `
  const ind = (code, n) => code.replace(/\n/g, `\n${' '.repeat(n)}`)
  const usage = {
    react: `import {${list}} from '${path}'\n\n${tree('react', ev ? `on${cap(ev.name)}={(e) => console.log(e)}` : '')}`,
    solid: `import {${list}} from '${path}'\n\n${tree('solid', ev ? `on${cap(ev.name)}={(e) => console.log(e)}` : '')}`,
    vue: `<script setup lang="ts">\nimport {${list}} from '${path}'\n</script>\n\n<template>\n  ${ind(tree('vue', ev ? `@${kebab(ev.name)}="(e) => console.log(e)"` : ''), 2)}\n</template>`,
    svelte: `<script lang="ts">\n  import {${list}} from '${path}'\n</script>\n\n${tree('svelte', ev ? `on${ev.name.toLowerCase()}={(e) => console.log(e)}` : '')}`,
    angular: `import { ${N}Parts } from '${path}'\n\n@Component({\n  imports: [${N}Parts],\n  template: \`\n    ${ind(tree('angular', ev ? `(${ev.name})="log($event)"` : ''), 4)}\n  \`,\n})`,
    web: `import { define${N}Parts } from '${path}'\n\ndefine${N}Parts()\ndocument.body.insertAdjacentHTML('beforeend', \`\n${tree('web', '')}\n\`)${ev ? `\ndocument.querySelector('us-${slug}-root')!.addEventListener('${ev.name.toLowerCase()}', (e) => console.log((e as CustomEvent).detail))` : ''}`,
  }
  const parts = [
    { name: `${N}Root`, tag: `us-${slug}-root`, desc: spec.parts.description ?? '' },
    ...spec.parts.list.map((p) => ({ name: `${N}${p.name}`, tag: `us-${kebabPart(p.name)}`, desc: p.description ?? '', content: !!p.slots?.length })),
  ]
  return { list: parts, usage }
}

// The maps and the map blocks have their controllers in @uispace/maps (d3-geo and TopoJSON stay
// out of core). The tile maps also run on MapLibre 5, an optional peer of @uispace/maps. Pinned:
// MapLibre 6 is a new major, and a CLI that installs each package @latest (shadcn-svelte) would pick
// it and fail the peer.
const TILE_MAPS = new Set(['tile-map', 'route-map', 'cluster-map', 'geojson-map', 'heatmap-map', 'uptime-monitor', 'quake-watch', 'delivery-tracker', 'store-locator'])
const MAPS = new Set([...TILE_MAPS, 'choropleth-map', 'flow-map', 'globe-map', 'dot-map', 'analytics-card', 'analytics-map', 'choropleth-report', 'community-globe', 'logistics-network'])

// Whether a spec's template (or a component nested in it) uses a UI SDK primitive with prim():
// its files then import the framework's UI SDK package (@ui-sdk/react, …).
function usesPrims(node, seen = new Set()) {
  if (!node || typeof node === 'string') return false
  if (node.t === 'prim') return true
  if (node.t === 'use') { if (seen.has(node.component.slug)) return false; seen.add(node.component.slug); return usesPrims(node.component.template, seen) }
  return [...(node.children ?? []), ...(node.then ?? []), ...(node.else ?? []), ...(node.fallback ?? []), ...(node.body ? [node.body] : [])].some((c) => usesPrims(c, seen))
}

// What a component loads by itself when it first shows, and an app has to have.
const PEERS = { 'rich-text': ['@tiptap/core@3', '@tiptap/pm@3', '@tiptap/starter-kit@3'], 'pdf-viewer': ['pdfjs-dist@6'] }

function install(kind, pro, slug = '', spec = null) {
  if (kind === 'primitive') return Object.fromEntries(FWS.map((f) => [f, [`@ui-sdk/${f}`, '@uispace/theme']]))
  const scene = kind === 'three' || kind === 'webgl'
  const base = ['@uispace/core', '@uispace/theme', '@ui-sdk/core', 'animejs', ...(scene ? [pro ? '@uispace/pro' : '@uispace/scenes', 'three'] : []), ...(MAPS.has(slug) ? ['@uispace/maps'] : []), ...(TILE_MAPS.has(slug) ? ['maplibre-gl@5'] : []), ...(PEERS[slug] ?? [])]
  const prims = !!spec && usesPrims(spec.template)
  return Object.fromEntries(FWS.map((f) => [f, [...base, ...(prims ? [`@ui-sdk/${f}`] : []), ...(f === 'web' ? ['@uispace/web'] : [])]]))
}

// ---------------------------------------------------------------- FAQ and accessibility defaults

function autoFaq(e, spec, doc, reduced) {
  const faq = []
  const visual = e.kind === 'three' || e.kind === 'webgl'
  if (visual) {
    faq.push(['Can I put my own content on top?', `Yes. Children go in the \`content\` layer above the canvas, so headings and buttons stay real, selectable HTML.`])
    faq.push(['What happens with several scenes on one page?', 'They share one WebGL context, so you can use as many as you like. Each scene only renders while it is on screen and the tab is visible.'])
    faq.push(['How do I change the colours?', 'Pass up to three CSS colours in `colors`. Without them the scene uses the theme’s primary colour and two partners, and follows the framework accent on this site.'])
  }
  if (e.kind !== 'primitive') {
    faq.push(['Does it work the same in every framework?', 'Yes. The behaviour lives in one framework-free controller in `@uispace/core`' + (e.pro ? ' (or `@uispace/pro`)' : e.kind === 'three' || e.kind === 'webgl' ? ' (or `@uispace/scenes`)' : MAPS.has(e.slug) ? ' (or `@uispace/maps`)' : '') + '; the React, Vue, Svelte, Solid, Angular and Web Components files only mount it, pass props and forward events.'])
    faq.push(['What about reduced motion?', visual ? 'With “reduce motion” turned on, the scene renders one still frame and stops animating; the pointer still answers.' : reduced ? 'It checks `prefers-reduced-motion` and skips its animation, landing straight on the final state. CSS transitions use the theme’s spring tokens, which drop to 0ms too.' : 'Its CSS transitions use the theme’s spring tokens, which drop to 0ms when “reduce motion” is on.'])
    faq.push(['How do I restyle it?', 'Every part has a `data-slot` (see Anatomy) and states show up as data attributes, so plain CSS can target anything. The theme sits in cascade layers, so your rules win without `!important`.'])
  } else {
    faq.push(['Where does the behaviour come from?', 'From UI SDK: the parts handle focus, keyboard and ARIA. uispace only adds the soft, tactile theme, so you can follow UI SDK’s own docs for every option.'])
    faq.push(['How do I restyle it?', 'Each part carries a `data-slot`, and states are data attributes such as `data-open` or `data-checked`. The theme sits in cascade layers, so your CSS wins.'])
  }
  return [...(doc.faq ?? []), ...faq.filter(([q]) => !(doc.faq ?? []).some(([d]) => d === q))]
}

function autoA11y(e, spec) {
  if (e.kind === 'three' || e.kind === 'webgl') return ['The canvas is decorative and hidden from assistive technology (`aria-hidden`); anything meaningful belongs in the content you place on top.', 'Nothing depends on the pointer: the scene animates on its own, and pointer reactions are extras.', 'Under `prefers-reduced-motion` it draws a single still frame.']
  const out = []
  const src = JSON.stringify(spec?.template ?? {})
  if (/"role":"/.test(src)) out.push(`Uses native elements and ARIA roles (${uniq([...src.matchAll(/"role":"(\w+)"/g)].map((m) => `\`${m[1]}\``)).join(', ')}) so assistive technology announces each part correctly.`)
  if (/"button"/.test(src)) out.push('Interactive parts are real `<button>` elements, reachable with Tab and activated with Enter or Space.')
  if (/aria-live/.test(src)) out.push('Changes are announced through a live region.')
  if (!out.length) out.push('Renders plain semantic HTML; motion is decorative and never the only way information is shown.')
  return out
}

// ---------------------------------------------------------------- markdown (Copy Markdown, llms.txt)

function markdown(e, d) {
  const lines = [`# ${e.title}`, '', e.description, '', ...d.intro.flatMap((p) => [p.replace(/\[\[([\w-]+)\]\]/g, '$1'), '']), '## Installation', '', '```bash', `pnpm add ${d.install.react.join(' ')}`, '```', '']
  if (d.usage) lines.push('## Usage (React)', '', '```tsx', d.usage.react, '```', '')
  lines.push('## Accessibility', '', ...d.a11y.map((a) => `- ${a}`), '')
  if (d.keys.length) lines.push('| Key | Action |', '| --- | --- |', ...d.keys.map(([k, a]) => `| ${k} | ${a} |`), '')
  if (d.props.length) lines.push('## Props', '', '| Prop | Type | Default | Description |', '| --- | --- | --- | --- |', ...d.props.map((p) => `| ${p.name} | \`${p.type.replace(/\|/g, '\\|')}\` | ${p.default || '—'} | ${p.desc || ''} |`), '')
  if (d.events.length) lines.push('## Events', '', ...d.events.map((v) => `- \`${v.name}\` (\`${v.type}\`): ${v.desc}`), '')
  if (d.controller) {
    const c = d.controller
    lines.push('## Controller', '', `\`${c.create}(props)\` from \`${c.from}\`: the behaviour without a framework. It has \`mount(el)\`, \`getState()\`, \`subscribe(listener)\` and \`destroy()\`${c.setters.length ? ', and a setter for each prop' : ''}.`, '')
    if (c.actions.length) lines.push(...c.actions.map((a) => `- \`${a.name}\` (\`${a.sig}\`): ${a.text}`), '')
    if (c.state.length) lines.push(`State: ${c.state.map((s) => `\`${s.name}\``).join(', ')}`, '')
  }
  if (d.functions.length) lines.push('## Functions', '', ...d.functions.flatMap((f) => [`### ${f.name}`, '', `\`${f.sig}\``, '', f.text, '', '```ts', f.code, '```', '']))
  if (d.faq.length) lines.push('## FAQ', '', ...d.faq.flatMap(([q, a]) => [`### ${q}`, '', a, '']))
  return lines.join('\n')
}

// ---------------------------------------------------------------- build

// A template's page: its page file in every framework and the content file it imports.
function templateDoc(e) {
  const usage = Object.fromEntries(FWS.map((f) => [f, read(join(root, 'registry/generated-templates', f, `${e.slug}.${EXT[f]}`)).trim()]))
  const content = read(join(root, 'registry/generated-templates/content', `${e.slug}.ts`)).trim()
  const d = {
    name: '', live: false, intro: [`${e.blocks.length} sections art-directed as one product: a fictional brand with its own accent, scheme, type and copy, written so the page reads like a real launch rather than a block catalogue.`, `The page file sets the look on its \`main\` element (the brand's CSS variables and colour scheme) and imports everything it says from a content file beside it. Copy both, add the blocks it uses, then change the brand in one place and the words in the other. Every block still works on its own, so swap, reorder or drop them freely.`], install: install(e.scenes?.length ? 'three' : 'block', e.pro), anatomy: { tree: [], code: {} }, usage, content,
    a11y: [], keys: [], demos: [], faq: [], props: [], events: [], slots: [], dataAttrs: [], cssVars: [], functions: [], pairs: [], related: [], based: 'uispace blocks',
  }
  d.markdown = [`# ${e.title}`, '', e.description, '', `Blocks, top to bottom: ${e.blocks.join(', ')}.`, '', '## Page (React)', '', '```tsx', usage.react, '```', '', '## content.ts', '', '```ts', content, '```', ''].join('\n')
  return d
}

export async function buildDocs(catalog) {
  const written = (await import(pathToFileURL(join(root, 'registry/docs/index.mjs')).href + `?t=${Date.now()}`)).default
  const functions = (await import(pathToFileURL(join(root, 'registry/docs/functions.mjs')).href + `?t=${Date.now()}`)).default
  // The avatars under Persona's examples, drawn here by the functions they are about.
  const dist = (f) => import(pathToFileURL(join(root, 'packages/core/dist', f)).href)
  const [persona, styles] = existsSync(join(root, 'packages/core/dist/components/persona.js')) ? await Promise.all([dist('components/persona.js'), dist('persona/styles.js')]) : []
  const drawn = (look) => ({ src: persona.personaUri(persona.personaSvg({ ...look, variant: styles[look.variant] })), alt: [look.name, look.variant, ...Object.values(look.traits ?? {})].filter(Boolean).join(', '), label: look.variant ?? (Object.values(look.traits ?? {}).join(', ') || 'from the name') })
  const file = join(root, 'apps/site/data/controllers.json')
  const controllers = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
  const out = {}
  for (const e of catalog) {
    const doc = written[e.slug] ?? {}
    if (e.kind === 'template') {
      out[e.slug] = templateDoc(e)
      continue
    }
    let spec = null
    let specSrc = ''
    let controllerSrc = ''
    if (e.kind !== 'primitive') {
      const file = join(root, e.pro ? 'registry/pro' : 'registry', e.slug, `${e.slug}.spec.mjs`)
      specSrc = read(file)
      spec = (await import(pathToFileURL(file).href)).default
      controllerSrc = read(join(root, e.pro ? 'packages/pro/src' : 'packages/core/src/components', `${e.slug}.ts`)) || read(join(root, 'packages/core/src', `${e.slug}.ts`))
    }
    const reduced = /reduced-motion/.test(controllerSrc)
    let anatomy
    let usageCode
    let dataAttrs = []
    let cssVars = []
    if (spec) {
      const tree = dedupe(slotTree(spec.template))
      const parts = new Set()
      const collect = (n) => (n.slot && parts.add(n.slot), (n.children ?? []).forEach(collect))
      tree.forEach(collect)
      parts.delete('button')
      anatomy = { tree, code: { html: anatomyCode(tree) } }
      usageCode = usage(spec, e.kind, withSource(await samples(spec), spec, e.pro))
      dataAttrs = dataAttributes(spec.template, controllerSrc)
      cssVars = cssVariables(parts, spec.template, controllerSrc).map((v) => ({ ...v, desc: doc.vars?.[v.name] ?? '' }))
    } else {
      const code = {}
      const imports = {}
      let tree = []
      for (const f of FWS) {
        const src = read(join(root, 'apps/playground/src/components', f, `${e.slug}.${EXT[f]}`))
        if (!src) continue
        const t = partsTree(src, f)
        if (f === 'react') tree = t
        code[f] = partsCode(t, f)
        imports[f] = sdkImports(src)
      }
      // Shown by data-slot, like every other anatomy: UI SDK names each part's slot after the
      // part in kebab case (DialogContent renders data-slot="dialog-content").
      const toNodes = (list) => list.map((n) => ({ slot: n.part.replace(/\./g, '').replace(/(?<=[a-z0-9])([A-Z])/g, '-$1').toLowerCase(), tag: '', children: toNodes(n.children) }))
      anatomy = { tree: toNodes(tree), code: {}, sdk: true }
      usageCode = Object.fromEntries(FWS.filter((f) => code[f]).map((f) => [f, `${imports[f].join('\n')}\n\n${code[f]}`]))
    }
    const comments = specComments(specSrc)
    const props = (spec?.props ?? []).map((p) => {
      const note = doc.props?.[p.name]
      return { name: p.name, type: p.type, required: !p.optional, default: (Array.isArray(note) ? note[0] : '') || '', desc: (Array.isArray(note) ? note[1] : note) || comments[p.name] || '' }
    })
    const events = (spec?.events ?? []).map((v) => ({ name: v.name, type: v.type, desc: doc.events?.[v.name] || comments[v.name] || '' }))
    const slots = (spec?.slots ?? []).map((s) => ({ name: s.name, receives: s.arg ? s.arg.type : '', desc: doc.slots?.[s.name] || (s.name === 'default' ? 'Content inside the component.' : '') }))
    const d = {
      name: spec?.name ?? '',
      // The Customize panel can set props live on open components that take no content.
      live: !!spec && !e.pro && !(spec.slots ?? []).length && !spec.demo?.content && !spec.demo?.slots,
      intro: doc.intro ?? [e.description],
      install: install(e.kind, e.pro, e.slug, spec),
      anatomy,
      usage: usageCode,
      parts: partsDocs(spec),
      a11y: doc.a11y ?? autoA11y(e, spec),
      keys: doc.keys ?? [],
      demos: [...(doc.demos ?? []), ...(e.kind === 'primitive' ? sdkDemos[e.slug] ?? [] : [])].map((v) => ({ id: `${e.slug}--${v.id}`, name: v.name, text: v.text ?? '' })),
      faq: autoFaq(e, spec, doc, reduced),
      props,
      events,
      slots,
      dataAttrs,
      cssVars,
      controller: controllers[e.slug],
      functions: (functions[e.slug] ?? []).map(({ show, ...f }) => ({ ...f, pictures: persona && show ? show.map(drawn) : [] })),
      pairs: doc.pairs ?? [],
      related: doc.related ?? [],
      based: doc.based ?? (e.kind === 'primitive' ? 'UI SDK' : e.kind === 'three' ? 'Three.js' : e.kind === 'webgl' ? 'WebGL' : 'anime.js'),
    }
    d.markdown = markdown(e, d)
    out[e.slug] = d
  }
  return out
}

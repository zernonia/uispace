// Gallery examples from each spec's `demo` section, in all six frameworks, written to
// apps/playground/src/animated/<framework>/<slug>.<ext>. Hand-written examples (files
// without the generated marker) are left alone.
//
//   demo: {
//     imports: ['words', 'nextWord'],          // from apps/playground/src/animated/items.ts
//     state: { word: 'words[0]' },              // local state, initial values
//     props: { text: 'word' },                  // component props (expressions)
//     events: { change: '`Picked ${e.item.label}`' },  // log a message; `e` is the event
//     sets: { change: ['word', 'e.value'] },   // …and set a state variable from it, so a controlled prop follows
//     content: '<button data-slot="button">Hi</button>', // default slot (HTML)
//     slots: { before: '<div>…</div>' },        // named slots without an argument (HTML)
//     controls: [{ label: 'Next word', set: ['word', 'nextWord(word)'] }],
//     scene: { class: 'badge-scene', before: '<p>…</p>', after: '…' }, // static HTML around it
//   }
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'apps/playground/src/animated')
const MARK = 'Generated from the spec demo'
const cap = (s) => s[0].toUpperCase() + s.slice(1)
const lower = (s) => s.toLowerCase()
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
const indent = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n')
const vars = (d) => Object.keys(d.state ?? {})
/** Rewrite references to state variables (`word` → `word()`), for Solid and Angular. */
const call = (d, expr) => vars(d).reduce((e, v) => e.replace(new RegExp(`(?<![.\\w])${v}(?![\\w(])`, 'g'), `${v}()`), expr)
/** What an event does: sets its state variable (`sets`), then logs. `set(name, expr)` is the framework's way to set. */
const handler = (d, k, e, set) => (d.sets?.[k] ? `{ ${set(...d.sets[k])}; log(${e}) }` : `log(${e})`)
const itemsImport = (d) => (d.imports?.length ? `import { ${d.imports.join(', ')} } from '../items'\n` : '')
const usesLog = (d) => Object.keys(d.events ?? {}).length > 0
/** Put the demo in its scene: a wrapper with some static markup around it, so it is seen in use. */
// `{page}` in it shows the demo's state variable `page`; `attrs` go on the wrapper.
const TOKEN = /\{(\w+)\}/g
const live = (fw, d) => (html) => html.replace(TOKEN, (all, k) => (!(k in (d.state ?? {})) ? all : { vue: `{{ ${k} }}`, solid: `{${k}()}`, angular: `{{ ${k}() }}`, web: `<span data-live="${k}">${String(d.state[k]).replace(/^'|'$/g, '')}</span>` }[fw] ?? all))
const scened = (d, body, html = (x) => x, cls = 'class') => (d.scene ? `<div ${cls}="demo-scene ${d.scene.class ?? ''}"${d.scene.attrs ? ` ${d.scene.attrs}` : ''}${/scene-scroll/.test(d.scene.class) ? ` role="region" aria-label="Scroll here" ${cls === 'className' ? 'tabIndex={0}' : 'tabindex="0"'}` : ''}>\n${indent([html(d.scene.before ?? ''), body, html(d.scene.after ?? '')].filter(Boolean).join('\n'), 2)}\n</div>` : body)

// A slot that passes a value (a kanban card): `renders: { card: '<b>{item.title}</b>' }` is
// written in each framework's syntax, with the value named `item` and {…} as its expressions.
const renderSegs = (html) => html.split(/(\{[^{}]+\})/).filter(Boolean)
const renderAs = (fw, html) => renderSegs(html).map((x) => (!x.startsWith('{') ? x : fw === 'vue' || fw === 'angular' ? `{{ ${x.slice(1, -1)} }}` : fw === 'web' ? `\${${x.slice(1, -1)}}` : x)).join('')
const renders = (d) => Object.entries(d.renders ?? {})
function react(spec, d, from, solid = false) {
  const N = spec.name
  const v = (e) => (solid ? call(d, e) : e)
  const state = vars(d).map((k) => (solid ? `  const [${k}, set${cap(k)}] = createSignal(${d.state[k]})` : `  const [${k}, set${cap(k)}] = useState(${d.state[k]})`))
  const attrs = [
    ...Object.entries(d.props ?? {}).map(([k, e]) => `${k}={${v(e)}}`),
    ...Object.entries(d.events ?? {}).map(([k, e]) => `on${cap(k)}={(e) => ${handler(d, k, e, (n, x) => `set${cap(n)}(${v(x)})`)}}`),
  ]
  const jsx = (html) => (solid ? live('solid', d)(html) : html.replace(/ class=/g, ' className=').replace(/ for=/g, ' htmlFor='))
  const content = d.content ? jsx(d.content) : ''
  attrs.push(...Object.entries(d.slots ?? {}).map(([k, html]) => `${k}={${jsx(html)}}`))
  attrs.push(...renders(d).map(([k, html]) => `render${cap(k)}={(item) => (<>${jsx(renderAs('react', html))}</>)}`))
  const tag = `<${N}${attrs.length ? ' ' + attrs.join(' ') : ''}${content ? `>${content}</${N}>` : ' />'}`
  const controls = (d.controls ?? []).map((c) => `<button type="button" onClick={() => set${cap(c.set[0])}(${v(c.set[1])})}>${c.label}</button>`)
  const body = scened(d, controls.length ? `<div data-slot="stack">\n  ${tag}\n  <div data-slot="controls">${controls.join('')}</div>\n</div>` : tag, jsx, solid ? 'class' : 'className')
  return `${solid ? '' : '/** @jsxImportSource react */\n'}// ${MARK}: edit registry spec, then run \`pnpm generate\`.
${state.length ? (solid ? "import { createSignal } from 'solid-js'\n" : "import { useState } from 'react'\n") : ''}import { ${N} } from '${from}/${solid ? 'solid' : 'react'}/${spec.slug}'
${usesLog(d) ? `import { useLog } from '../../components/${solid ? 'solid' : 'react'}/log'\n` : ''}${itemsImport(d)}
export function Example() {
${usesLog(d) ? '  const log = useLog()\n' : ''}${state.join('\n')}${state.length ? '\n' : ''}  return (
${indent(body, 4)}
  )
}
`
}

function vue(spec, d, from) {
  const N = spec.name
  const attrs = [
    ...Object.entries(d.props ?? {}).map(([k, e]) => `:${kebab(k)}="${e.replace(/"/g, "'")}"`),
    ...Object.entries(d.events ?? {}).map(([k, e]) => `@${kebab(k)}="(e) => ${handler(d, k, e, (n, x) => `${n} = ${x}`).replace(/"/g, "'")}"`),
  ]
  const inner = (d.content ?? '') + Object.entries(d.slots ?? {}).map(([k, html]) => `<template #${k}>${html}</template>`).join('') + renders(d).map(([k, html]) => `<template #${k}="{ ${spec.slots.find((x) => x.name === k).arg.name}: item }">${renderAs('vue', html)}</template>`).join('')
  const tag = `<${N}${attrs.length ? ' ' + attrs.join(' ') : ''}${inner ? `>${inner}</${N}>` : ' />'}`
  const controls = (d.controls ?? []).map((c) => `<button type="button" @click="${c.set[0]} = ${c.set[1].replace(/"/g, "'")}">${c.label}</button>`)
  const body = scened(d, controls.length ? `<div data-slot="stack">\n  ${tag}\n  <div data-slot="controls">${controls.join('')}</div>\n</div>` : tag, live('vue', d))
  return `<script setup lang="ts">
// ${MARK}: edit registry spec, then run \`pnpm generate\`.
${vars(d).length ? "import { ref } from 'vue'\n" : ''}import ${N} from '${from}/vue/${spec.slug}.vue'
${usesLog(d) ? "import { useLog } from '../../components/vue/log'\n" : ''}${itemsImport(d)}${usesLog(d) ? '\nconst log = useLog()' : ''}
${vars(d).map((k) => `const ${k} = ref(${d.state[k]})`).join('\n')}
</script>

<template>
${indent(body, 2)}
</template>
`
}

function svelte(spec, d, from) {
  const N = spec.name
  const attrs = [
    ...Object.entries(d.props ?? {}).map(([k, e]) => `${k}={${e}}`),
    ...Object.entries(d.events ?? {}).map(([k, e]) => `on${lower(k)}={(e) => ${handler(d, k, e, (n, x) => `${n} = ${x}`)}}`),
  ]
  const inner = (d.content ?? '') + Object.entries(d.slots ?? {}).map(([k, html]) => `{#snippet ${k}()}${html}{/snippet}`).join('') + renders(d).map(([k, html]) => `{#snippet ${k}(item)}${renderAs('svelte', html)}{/snippet}`).join('')
  const tag = `<${N}${attrs.length ? ' ' + attrs.join(' ') : ''}${inner ? `>${inner}</${N}>` : ' />'}`
  const controls = (d.controls ?? []).map((c) => `<button type="button" onclick={() => (${c.set[0]} = ${c.set[1]})}>${c.label}</button>`)
  const body = scened(d, controls.length ? `<div data-slot="stack">\n  ${tag}\n  <div data-slot="controls">${controls.join('')}</div>\n</div>` : tag, live('svelte', d))
  return `<script lang="ts">
  // ${MARK}: edit registry spec, then run \`pnpm generate\`.
  import ${N} from '${from}/svelte/${spec.slug}.svelte'
${usesLog(d) ? "  import { useLog } from '../../components/svelte/log'\n" : ''}${d.imports?.length ? `  import { ${d.imports.join(', ')} } from '../items'\n` : ''}${usesLog(d) ? '\n  const log = useLog()' : ''}
${vars(d).map((k) => `  let ${k} = $state(${d.state[k]})`).join('\n')}
</script>

${body}
`
}

function angular(spec, d, from) {
  const N = spec.name
  const attrs = [
    ...Object.entries(d.props ?? {}).map(([k, e]) => `[${k}]="${call(d, e).replace(/"/g, "'")}"`),
    ...Object.entries(d.events ?? {}).map(([k]) => `(${k})="on${cap(k)}($event)"`),
  ]
  const named = Object.entries(d.slots ?? {}).map(([k, html]) => html.replace(/^<(\w+)/, `<$1 slot="${k}"`)).join('')
  const templates = renders(d).map(([k, html]) => `<ng-template #${k} let-item>${renderAs('angular', html)}</ng-template>`).join('')
  const tag = `<us-${spec.slug}${attrs.length ? ' ' + attrs.join(' ') : ''}>${d.content ?? ''}${named}${templates}</us-${spec.slug}>`
  const controls = (d.controls ?? []).map((c) => `<button type="button" (click)="${c.set[0]}.set(${call(d, c.set[1]).replace(/"/g, "'")})">${c.label}</button>`)
  const body = scened(d, controls.length ? `<div data-slot="stack">\n  ${tag}\n  <div data-slot="controls">${controls.join('')}</div>\n</div>` : tag, live('angular', d))
  // Angular templates only see the component's fields, so globals they use become fields too.
  const globals = ['Math', 'JSON', 'Date'].filter((g) => JSON.stringify(d).includes(`${g}.`))
  const fields = [
    ...globals.map((g) => `  protected readonly ${g} = ${g}`),
    ...(d.imports ?? []).map((n) => `  protected readonly ${n} = ${n}`),
    ...vars(d).map((k) => `  protected readonly ${k} = signal(${d.state[k]})`),
    ...(usesLog(d) ? ['  protected readonly log = useLog()'] : []),
    // eslint-disable-next-line
    ...Object.entries(d.events ?? {}).map(([k, e]) => `  protected on${cap(k)}(e: any) {\n${d.sets?.[k] ? `    this.${d.sets[k][0]}.set(${vars(d).reduce((x, n) => x.replace(new RegExp(`(?<![.\\w])${n}(?![\\w(])`, 'g'), `this.${n}()`), d.sets[k][1])})\n` : ''}    this.log(${e})\n  }`),
  ]
  return `// ${MARK}: edit registry spec, then run \`pnpm generate\`.
import { Component${vars(d).length ? ', signal' : ''} } from '@angular/core'
import { ${N} } from '${from}/angular/${spec.slug}'
${usesLog(d) ? "import { useLog } from '../../components/angular/log'\n" : ''}${itemsImport(d)}
@Component({
  selector: 'demo-${d.id ?? spec.slug}',
  imports: [${N}],
  template: \`
${indent(body, 4)}
  \`,
})
export class Example {
${fields.join('\n')}
}
`
}

const tokens = (d) => [...new Set([...`${d.scene?.before ?? ''}${d.scene?.after ?? ''}`.matchAll(TOKEN)].map((m) => m[1]).filter((k) => k in (d.state ?? {})))]
function web(spec, d, from) {
  const N = spec.name
  const assign = Object.entries(d.props ?? {}).map(([k, e]) => `  el.${k} = ${e}`)
  const controls = d.controls ?? []
  return `// ${MARK}: edit registry spec, then run \`pnpm generate\`.
import { define${N}, type ${N}Element } from '${from}/web/${spec.slug}'
${usesLog(d) ? "import { log } from '../../components/web/log'\n" : ''}${itemsImport(d)}
export function mount(root: HTMLElement) {
  define${N}()
${vars(d).map((k) => `  let ${k} = ${d.state[k]}`).join('\n')}
  const el = document.createElement('us-${spec.slug}') as ${N}Element
${d.content || d.slots ? `  el.innerHTML = ${JSON.stringify((d.content ?? '') + Object.entries(d.slots ?? {}).map(([k, html]) => html.replace(/^<(\w+)/, `<$1 slot="${k}"`)).join(''))}\n` : ''}  const apply = () => {
${indent(assign.join('\n') || '  // no props', 2)}${tokens(d).map((k) => `\n    root.querySelectorAll('[data-live="${k}"]').forEach((e) => (e.textContent = ${k}))`).join('')}
  }
  apply()
${renders(d).map(([k, html]) => `  el.render${cap(k)} = (item: any) => {\n    const node = document.createElement('div')\n    node.style.display = 'contents'\n    node.innerHTML = \`${renderAs('web', html)}\`\n    return node\n  }`).join('\n')}
${Object.entries(d.events ?? {}).map(([k, e]) => `  el.addEventListener('${lower(k)}', (event) => {\n    const e = (event as CustomEvent).detail\n${d.sets?.[k] ? `    ${d.sets[k][0]} = ${d.sets[k][1]}\n    apply()\n` : ''}    log(root, ${e})\n  })`).join('\n')}
${controls.length ? `  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
${controls.map((c, i) => `  const b${i} = document.createElement('button')
  b${i}.type = 'button'
  b${i}.textContent = ${JSON.stringify(c.label)}
  b${i}.addEventListener('click', () => {
    ${c.set[0]} = ${c.set[1]}
    apply()
  })
  row.append(b${i})`).join('\n')}
  stack.append(el, row)
  ${d.scene ? 'place(root, stack)' : 'root.append(stack)'}` : `  ${d.scene ? 'place(root, el)' : 'root.append(el)'}`}
}
${d.scene ? `
// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = ${JSON.stringify(`demo-scene ${d.scene.class ?? ''}`.trim())}
${/scene-scroll/.test(d.scene.class) ? "  scene.tabIndex = 0\n  scene.setAttribute('role', 'region')\n  scene.setAttribute('aria-label', 'Scroll here')\n" : ''}${(d.scene.attrs ?? '').split(' ').filter(Boolean).map((a) => `  scene.setAttribute('${a.split('=')[0]}', ${a.split('=')[1] ?? "''"})\n`).join('')}  scene.innerHTML = ${JSON.stringify(`${d.scene.before ?? ''}<i data-demo-here></i>${d.scene.after ?? ''}`.replace(TOKEN, (all, k) => (k in (d.state ?? {}) ? `<span data-live="${k}">${String(d.state[k]).replace(/^'|'$/g, '')}</span>` : all)))}
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
` : ''}`
}

// A demo of a primitive's parts: `parts` lays them out, each item a part's name ('Search'), a
// part with content ({ part: 'Empty', text: 'Nothing here' }) or a wrapper element
// ({ tag: 'div', class: 'row', children: [...] }). Root props and events are the demo's.
const partAttrs = (fw, attrs = {}) => Object.entries(attrs).map(([k, v]) => (v === true ? ({ svelte: `${k}={true}`, angular: `[${k}]="true"` }[fw] ?? k) : `${k}="${v}"`)).map((a) => ` ${a}`).join('')
function partsDemo(fw, spec, d, from) {
  const N = spec.name
  const names = new Set()
  const tagOf = (part) => (fw === 'angular' || fw === 'web' ? `us-${spec.slug}${kebab(part)}` : (names.add(`${N}${part}`), `${N}${part}`))
  const cls = fw === 'react' ? 'className' : 'class'
  const isPart = (n) => n === 'Root' || spec.parts.list.some((p) => p.name === n)
  const html = (t) => (fw === 'react' ? t.replace(/ class=/g, ' className=') : live(fw, d)(t))
  const state = vars(d)
  const node = (n) => {
    // A bare string is a part's name, or text when it isn't one ('Open' beside a Shortcut).
    if (typeof n === 'string') return !isPart(n) ? html(n) : fw === 'angular' || fw === 'web' ? `<${tagOf(n)}></${tagOf(n)}>` : `<${tagOf(n)} />`
    if (n.part && !n.children && !n.text) return fw === 'angular' || fw === 'web' ? `<${tagOf(n.part)}${partAttrs(fw, n.attrs)}></${tagOf(n.part)}>` : `<${tagOf(n.part)}${partAttrs(fw, n.attrs)} />`
    if (n.part) return `<${tagOf(n.part)}${partAttrs(fw, n.attrs)}>${n.children ? `\n${indent(n.children.map(node).join('\n'), 2)}\n` : html(n.text ?? '')}</${tagOf(n.part)}>`
    return `<${n.tag}${n.class ? ` ${cls}="${n.class}"` : ''}>\n${indent(n.children.map(node).join('\n'), 2)}\n</${n.tag}>`
  }
  const inner = d.parts.map(node).join('\n')
  const rootTag = tagOf('Root')
  const props = Object.entries(d.props ?? {}), events = Object.entries(d.events ?? {})
  const open = {
    react: [...props.map(([k, e]) => `${k}={${e}}`), ...events.map(([k, e]) => `on${cap(k)}={(e) => ${handler(d, k, e, (n, x) => `set${cap(n)}(${x})`)}}`)],
    solid: [...props.map(([k, e]) => `${k}={${call(d, e)}}`), ...events.map(([k, e]) => `on${cap(k)}={(e) => ${handler(d, k, e, (n, x) => `set${cap(n)}(${x})`)}}`)],
    vue: [...props.map(([k, e]) => `:${kebab(k)}="${e.replace(/"/g, "'")}"`), ...events.map(([k, e]) => `@${kebab(k)}="(e) => ${handler(d, k, e, (n, x) => `${n} = ${x}`).replace(/"/g, "'")}"`)],
    svelte: [...props.map(([k, e]) => `${k}={${e}}`), ...events.map(([k, e]) => `on${lower(k)}={(e) => ${handler(d, k, e, (n, x) => `${n} = ${x}`)}}`)],
    angular: [...props.map(([k, e]) => `[${k}]="${call(d, e).replace(/"/g, "'")}"`), ...events.map(([k]) => `(${k})="on${cap(k)}($event)"`)],
    web: [],
  }[fw]
  const tree = `<${rootTag}${open.length ? ' ' + open.join(' ') : ''}>\n${indent(inner, 2)}\n</${rootTag}>`
  const body = scened(d, tree, html, fw === 'react' ? 'className' : 'class')
  const header = `// ${MARK}: edit registry spec, then run \`pnpm generate\`.`
  const log = usesLog(d)
  if (fw === 'react' || fw === 'solid') return `${fw === 'react' ? '/** @jsxImportSource react */\n' : ''}${header}
${state.length ? (fw === 'solid' ? "import { createSignal } from 'solid-js'\n" : "import { useState } from 'react'\n") : ''}import { ${[...names].join(', ')} } from '${from}/${fw}/${spec.slug}-parts'
${log ? `import { useLog } from '../../components/${fw}/log'\n` : ''}${itemsImport(d)}
export function Example() {
${log ? '  const log = useLog()\n' : ''}${state.map((k) => `  const [${k}, set${cap(k)}] = ${fw === 'solid' ? 'createSignal' : 'useState'}(${d.state[k]})\n`).join('')}  return (
${indent(body, 4)}
  )
}
`
  if (fw === 'vue') return `<script setup lang="ts">
${header}
${state.length ? "import { ref } from 'vue'\n" : ''}import { ${[...names].join(', ')} } from '${from}/vue/${spec.slug}-parts'
${log ? "import { useLog } from '../../components/vue/log'\n" : ''}${itemsImport(d)}${log ? '\nconst log = useLog()\n' : ''}${state.map((k) => `const ${k} = ref(${d.state[k]})\n`).join('')}</script>

<template>
${indent(body, 2)}
</template>
`
  if (fw === 'svelte') return `<script lang="ts">
  ${header}
  import { ${[...names].join(', ')} } from '${from}/svelte/${spec.slug}-parts'
${log ? "  import { useLog } from '../../components/svelte/log'\n" : ''}${d.imports?.length ? `  import { ${d.imports.join(', ')} } from '../items'\n` : ''}${log ? '\n  const log = useLog()\n' : ''}${state.map((k) => `  let ${k} = $state(${d.state[k]})\n`).join('')}</script>

${body}
`
  if (fw === 'angular') {
    const fields = [
      ...(d.imports ?? []).map((n) => `  protected readonly ${n} = ${n}`),
      ...(log ? ['  protected readonly log = useLog()'] : []),
      ...state.map((k) => `  protected readonly ${k} = signal(${d.state[k]})`),
      ...events.map(([k, e]) => `  protected on${cap(k)}(e: any) {\n${d.sets?.[k] ? `    this.${d.sets[k][0]}.set(${d.sets[k][1]})\n` : ''}    this.log(${e})\n  }`),
    ]
    return `${header}
import { Component${state.length ? ', signal' : ''} } from '@angular/core'
import { ${N}Parts } from '${from}/angular/${spec.slug}-parts'
${log ? "import { useLog } from '../../components/angular/log'\n" : ''}${itemsImport(d)}
@Component({
  selector: 'demo-${d.id ?? spec.slug}',
  imports: [${N}Parts],
  template: \`
${indent(body, 4)}
  \`,
})
export class Example {
${fields.join('\n')}
}
`
  }
  return `${header}
import { define${N}Parts } from '${from}/web/${spec.slug}-parts'
${log ? "import { log } from '../../components/web/log'\n" : ''}${itemsImport(d)}
export function mount(root: HTMLElement) {
  define${N}Parts()
  const host = document.createElement('div')
  host.innerHTML = ${JSON.stringify(body)}
  const el = host.querySelector('us-${spec.slug}-root') as any
${state.map((k) => `  let ${k} = ${d.state[k]}\n`).join('')}${props.map(([k, e]) => `  el.${k} = ${e}`).join('\n')}
${events.map(([k, e]) => `  el.addEventListener('${lower(k)}', (event: Event) => {\n    const e = (event as CustomEvent).detail\n${d.sets?.[k] ? `    ${d.sets[k][0]} = ${d.sets[k][1]}\n    root.querySelectorAll('[data-live="${d.sets[k][0]}"]').forEach((l) => (l.textContent = ${d.sets[k][0]}))\n` : ''}    log(root, ${e})\n  })`).join('\n')}
  root.append(...host.childNodes)
}
`
}

// A docs demo: the main demo with some fields replaced; `props`, `state` and `events` merge
// key by key (null removes one).
function variant(base, v, id) {
  const merge = (a = {}, b) => (b ? Object.fromEntries(Object.entries({ ...a, ...b }).filter(([, x]) => x !== null)) : a)
  return {
    ...base,
    id,
    imports: [...new Set([...(base.imports ?? []), ...(v.imports ?? [])])],
    state: merge(base.state, v.state),
    props: merge(base.props, v.props),
    events: merge(base.events, v.events),
    // A demo that fixes the prop itself has no variable to set.
    sets: Object.fromEntries(Object.entries(merge(base.sets, v.sets) ?? {}).filter(([, [n]]) => n in (merge(base.state, v.state) ?? {}))),
    ...(v.content !== undefined ? { content: v.content } : {}),
    ...(v.slots !== undefined ? { slots: v.slots } : {}),
    ...(v.controls !== undefined ? { controls: v.controls } : {}),
    ...(v.scene !== undefined ? { scene: v.scene } : {}),
    ...(v.parts ? { parts: v.parts } : {}),
    ...(v.renders ? { renders: v.renders } : {}),
  }
}
const docs = (await import(pathToFileURL(join(root, 'registry/docs/index.mjs')).href)).default

const EMIT = { react: [react, 'tsx'], vue: [vue, 'vue'], svelte: [svelte, 'svelte'], solid: [(s, d, f) => react(s, d, f, true), 'tsx'], angular: [angular, 'ts'], web: [web, 'ts'] }
const index = { open: [], pro: [] }
// Starting values for the docs' Customize panel: each open component without slots, its demo
// props evaluated (state variables become constants).
const knobs = []
const knobImports = new Set()
for (const [base, from, kind] of [[join(root, 'registry'), '@registry', 'open'], [join(root, 'registry/pro'), '@registry-pro', 'pro']]) {
  for (const slug of readdirSync(base).filter((s) => existsSync(join(base, s, `${s}.spec.mjs`))).sort()) {
    index[kind].push(slug)
    const spec = (await import(pathToFileURL(join(base, slug, `${slug}.spec.mjs`)).href)).default
    if (!spec.demo) continue
    if (kind === 'open' && !spec.slots.length && !spec.demo.content && !spec.demo.slots) {
      for (const i of spec.demo.imports ?? []) knobImports.add(i)
      const consts = Object.entries(spec.demo.state ?? {}).map(([k, e]) => `const ${k} = ${e}; `).join('')
      knobs.push(`  '${slug}': () => { ${consts}return { ${Object.entries(spec.demo.props ?? {}).map(([k, e]) => `${JSON.stringify(k)}: ${e}`).join(', ')} } },`)
    }
    // The main demo, then the docs' extra demos: each overrides parts of the main one.
    const variants = [{ id: slug, d: spec.demo }, ...(docs[slug]?.demos ?? []).map((v) => ({ id: `${slug}--${v.id}`, d: variant(spec.demo, v, `${slug}--${v.id}`) }))]
    for (const { id, d } of variants) {
      for (const [fw, [emit, ext]] of Object.entries(EMIT)) {
        const file = join(out, fw, `${id}.${ext}`)
        if (existsSync(file) && !readFileSync(file, 'utf8').includes(MARK)) continue
        writeFileSync(file, d.parts ? partsDemo(fw, spec, d, from) : emit(spec, d, from))
      }
    }
  }
}
writeFileSync(join(out, 'knobs.ts'), `// ${MARK}: edit registry spec, then run \`pnpm generate\`.
// Starting props for the docs' Customize panel.
/* eslint-disable */
// @ts-nocheck
${knobImports.size ? `import { ${[...knobImports].sort().join(', ')} } from './items'\n` : ''}
export const knobs: Record<string, () => Record<string, unknown>> = {
${knobs.join('\n')}
}
`)
// The gallery lists every registry component from this.
writeFileSync(join(out, 'index.json'), JSON.stringify(index, null, 2) + '\n')
console.log(`demos: ${index.open.length} open, ${index.pro.length} pro`)

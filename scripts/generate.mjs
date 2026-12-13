// Turns every registry/<slug>/<slug>.spec.mjs into one file per framework under
// registry/generated/<framework>/. The files are what users copy into their apps: each one
// only renders the template and wires props, events and slots to the core controller.
import { readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const registry = join(root, 'registry')
const out = join(registry, 'generated')

const cap = (s) => s[0].toUpperCase() + s.slice(1)
const VOID = new Set(['img', 'input', 'br', 'hr', 'source', 'meta', 'link', 'area', 'col', 'embed', 'track', 'wbr'])
// HTML attributes React spells differently.
// SVG elements: the Web Components output must create them in the SVG namespace.
const SVG = new Set(['svg', 'path', 'circle', 'g', 'rect', 'line', 'polyline', 'polygon', 'defs', 'linearGradient', 'stop', 'ellipse'])
const REACT_NAMES = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', autocomplete: 'autoComplete', contenteditable: 'contentEditable', datetime: 'dateTime', 'stroke-dasharray': 'strokeDasharray', 'stroke-dashoffset': 'strokeDashoffset', 'stroke-width': 'strokeWidth', 'stop-color': 'stopColor', 'text-anchor': 'textAnchor', novalidate: 'noValidate', inputmode: 'inputMode', srclang: 'srcLang' }
const REACT_NUMBERS = new Set(['tabindex', 'rowspan', 'colspan', 'maxlength', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow'])
// React's camel-cased names for DOM events that aren't a single word.
const REACT_EVENTS = { pointerenter: 'PointerEnter', pointerleave: 'PointerLeave', pointerdown: 'PointerDown', pointerup: 'PointerUp', pointermove: 'PointerMove', keydown: 'KeyDown', keyup: 'KeyUp', contextmenu: 'ContextMenu', mouseenter: 'MouseEnter', mouseleave: 'MouseLeave', dblclick: 'DoubleClick' }
const BOOLEAN = new Set(['disabled', 'hidden', 'checked', 'inert', 'multiple', 'required', 'novalidate'])
const indent = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const attrEsc = (s) => esc(s).replace(/"/g, '&quot;')
// A Vue expression in a quoted attribute: the compiler decodes entities but type-checkers
// (vue-tsc) read them literally, so `&&` stays as written; a double quote becomes a single one.
const exprEsc = (s) => {
  if (!s.includes('"')) return s
  if (s.includes("'")) throw new Error(`Vue expression with both quote kinds: ${s}`)
  return s.replace(/"/g, "'")
}
const header = (spec) => `Generated from ${spec.source}: edit the spec, then run \`pnpm generate\`.`

/** Split element props into static attributes, bindings, events, CSS variables and the ref. */
function parts(props) {
  const r = { attrs: [], binds: [], events: [], vars: [], ref: undefined }
  for (const [k, v] of Object.entries(props)) {
    if (k === 'ref') r.ref = v
    else if (k.startsWith(':')) r.binds.push([k.slice(1), v])
    else if (k.startsWith('@')) r.events.push([k.slice(1), v])
    else if (k.startsWith('--')) r.vars.push([k, v])
    else r.attrs.push([k, v])
  }
  return r
}

const slotOf = (spec, name) => spec.slots.find((s) => s.name === name)
const opt = (p) => (p.optional ? '?' : '')
// React and Solid: a slot with no argument is a node prop (`children` for the default slot);
// one that passes an argument is a render prop.
const slotProp = (name) => (name === 'default' ? 'children' : name)
const jsxSlotType = (s, node) => (s.arg ? `render${cap(s.name)}?: (${s.arg.name}: ${s.arg.type}) => ${node}` : `${slotProp(s.name)}?: ${node}`)
const jsxSlot = (n, frag) => (!n.arg && !n.fallback.length ? `{props.${slotProp(n.name)}}` : n.arg
  ? `{props.render${cap(n.name)} ? props.render${cap(n.name)}(${n.arg}) : (\n${indent(frag(n.fallback), 2)}\n)}`
  : `{props.${slotProp(n.name)} ?? (\n${indent(frag(n.fallback), 2)}\n)}`)
const lower = (s) => s.toLowerCase()
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
// Angular and Web Components create the controller before inputs arrive.
const blank = (p) => (p.optional ? 'undefined' : p.type.endsWith('[]') ? `[] as ${p.type}` : `undefined as unknown as ${p.type}`)

// ---------------------------------------------------------------- markup emitters (JSX, Vue, Svelte, Angular)

function markup(node, f) {
  if (typeof node === 'string') return f.literal(node)
  switch (node.t) {
    case 'text': return f.text(node.expr)
    case 'each': return f.each(node)
    case 'if': return f.when(node)
    case 'slot': return f.slot(node)
    case 'use': return f.use(node)
    case 'el': {
      const p = parts(node.props)
      const open = [node.tag, ...f.attrs(p)].join(' ')
      const kids = node.children.map((c) => markup(c, f))
      if (VOID.has(node.tag)) return `<${open} />`
      if (!kids.length) return `<${open}></${node.tag}>`
      const inline = kids.every((k) => !k.includes('\n')) && kids.join('').length < 60
      return inline ? `<${open}>${kids.join('')}</${node.tag}>` : `<${open}>\n${indent(kids.join('\n'), 2)}\n</${node.tag}>`
    }
  }
  throw new Error(`unknown node ${node.t}`)
}

const children = (list, f) => list.map((c) => markup(c, f)).join('\n')

/** The other uispace components a template uses, once each. */
function usesOf(node, out = new Map()) {
  if (!node || typeof node === 'string') return out
  if (node.t === 'use') out.set(node.component.slug, node.component)
  for (const c of [...(node.children ?? []), ...(node.then ?? []), ...(node.else ?? []), ...(node.fallback ?? []), ...(node.body ? [node.body] : [])]) usesOf(c, out)
  return [...out.values()]
}
// A nested component's props, and its events: '@change': 'controller.pick($event.value)' — the
// handler reads the child's event detail as `$event` in every framework.
const useParts = (n) => {
  const p = parts(n.props)
  return { binds: p.binds, attrs: p.attrs, events: p.events }
}

// ---------------------------------------------------------------- React

function react(spec) {
  const N = spec.name
  const f = {
    // JSX drops whitespace at the edge of a text line, so edge spaces are kept as a string.
    literal: (s) => (/^\s|\s$/.test(s) ? `{'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'}` : esc(s).replace(/[{}]/g, (c) => `{'${c}'}`)),
    text: (e) => `{${e}}`,
    attrs: (p) => [
      ...p.attrs.map(([k, v]) => (REACT_NUMBERS.has(k) ? `${REACT_NAMES[k] ?? k}={${Number(v)}}` : BOOLEAN.has(k) ? (REACT_NAMES[k] ?? k) : `${REACT_NAMES[k] ?? k}="${attrEsc(v)}"`)),
      ...(p.ref ? [`ref={${p.ref}}`] : []),
      ...p.binds.map(([k, v]) => `${REACT_NAMES[k] ?? k}={${v}}`),
      ...p.events.map(([k, v]) => `on${REACT_EVENTS[k] ?? cap(k)}={() => ${v}}`),
      ...(p.vars.length ? [`style={{ ${p.vars.map(([k, v]) => `'${k}': ${v}`).join(', ')} } as CSSProperties}`] : []),
    ],
    each: (n) => `{${n.list}.map((${n.item}) => (\n${indent(markup(n.body, f).replace(/^<([\w.-]+)/, `<$1 key={${n.key}}`), 2)}\n))}`,
    when: (n) => `{${n.cond} ? (\n${indent(frag(n.then), 2)}\n) : ${n.else.length ? `(\n${indent(frag(n.else), 2)}\n)` : 'null'}}`,
    slot: (n) => jsxSlot(n, frag),
    use: (n) => {
      const p = useParts(n)
      return `<${n.component.name} ${[...p.attrs.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.binds.map(([k, v]) => `${k}={${v}}`), ...p.events.map(([k, v]) => `on${cap(k)}={($event) => ${v}}`)].join(' ')} />`
    },
  }
  const frag = (list) => (list.length === 1 && typeof list[0] === 'string' ? `'${list[0].replace(/'/g, "\\'")}'` : list.length === 1 && (list[0].t === 'el' || list[0].t === 'use') ? markup(list[0], f) : `<>\n${indent(children(list, f), 2)}\n</>`)
  const types = spec.controller.types
  return `'use client'
// ${header(spec)}
// ${spec.description}
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
${spec.controller.flush ? "import { flushSync } from 'react-dom'\n" : ''}import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${usesOf(spec.template).map((c) => `import { ${c.name} } from './${c.slug}'`).join('\n')}

export interface ${N}Props {
${spec.props.map((p) => `  ${p.name}${opt(p)}: ${p.type}`).join('\n')}
${spec.events.map((e) => `  on${cap(e.name)}?: (event: ${e.type}) => void`).join('\n')}
${spec.slots.map((s) => `  ${jsxSlotType(s, 'ReactNode')}`).join('\n')}
}

export function ${N}(props: ${N}Props) {
  const [controller] = useState(() => ${spec.controller.create}({ ${spec.props.map((p) => `${p.name}: props.${p.name}`).join(', ')} }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const ${spec.mount} = useRef<HTMLElementTagNameMap['${findTag(spec.template, spec.mount)}']>(null)

${spec.events.length ? `  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ ${spec.events.map((e) => `${e.option}: props.on${cap(e.name)}`).join(', ')} })
  })
` : ''}${spec.props.map((p) => `  useEffect(() => controller.${p.sync}(props.${p.name}), [controller, props.${p.name}])`).join('\n')}
  useEffect(() => {
    controller.mount(${spec.mount}.current!${spec.controller.flush ? ', () => flushSync(() => {})' : ''})
    return () => controller.destroy()
  }, [controller])

  return (
${indent(markup(spec.template, f), 4)}
  )
}
`
}

// ---------------------------------------------------------------- Vue

function vue(spec) {
  const f = {
    literal: (s) => esc(s).replace(/\{\{/g, '{ {'),
    text: (e) => `{{ ${e} }}`,
    attrs: (p) => [
      ...p.attrs.map(([k, v]) => (v === '' && BOOLEAN.has(k) ? k : `${k}="${attrEsc(v)}"`)),
      ...(p.ref ? [`ref="${p.ref}"`] : []),
      ...p.binds.map(([k, v]) => `:${k}="${exprEsc(v)}"`),
      ...p.events.map(([k, v]) => `@${k}="${exprEsc(v)}"`),
      ...(p.vars.length ? [`:style="{ ${p.vars.map(([k, v]) => `'${k}': ${exprEsc(v)}`).join(', ')} }"`] : []),
    ],
    each: (n) => markup(n.body, f).replace(/^<([\w.-]+)/, `<$1 v-for="${n.item} in ${n.list}" :key="${n.key}"`),
    when: (n) => n.then.length === 1 && n.then[0].t === 'el' && !n.else.length
      ? markup(n.then[0], f).replace(/^<([\w.-]+)/, `<$1 v-if="${exprEsc(n.cond)}"`)
      : `<template v-if="${exprEsc(n.cond)}">\n${indent(children(n.then, f), 2)}\n</template>` +
      (n.else.length ? `\n<template v-else>\n${indent(children(n.else, f), 2)}\n</template>` : ''),
    slot: (n) => `<slot${n.name === 'default' ? '' : ` name="${n.name}"`}${n.arg ? ` :${slotOf(spec, n.name).arg.name}="${n.arg}"` : ''}>\n${indent(children(n.fallback, f), 2)}\n</slot>`,
    use: (n) => {
      const p = useParts(n)
      return `<${n.component.name} ${[...p.attrs.map(([k, v]) => `${kebab(k)}="${attrEsc(v)}"`), ...p.binds.map(([k, v]) => `:${kebab(k)}="${exprEsc(v)}"`), ...p.events.map(([k, v]) => `@${k}="${exprEsc(v)}"`)].join(' ')} />`
    },
  }
  const types = spec.controller.types
  return `<script setup lang="ts">
// ${header(spec)}
// ${spec.description}
import { ${spec.controller.flush ? 'nextTick, ' : ''}onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${usesOf(spec.template).map((c) => `import ${c.name} from './${c.slug}.vue'`).join('\n')}

${(() => { const flags = spec.props.filter((p) => p.optional && p.type === 'boolean'); const list = `defineProps<{ ${spec.props.map((p) => `${p.name}${opt(p)}: ${p.type}`).join('; ')} }>()`; return flags.length ? `// Vue turns a missing boolean into false; undefined keeps the controller's default.\nconst props = withDefaults(${list}, { ${flags.map((p) => `${p.name}: undefined`).join(', ')} })` : `const props = ${list}` })()}
${spec.events.length ? `const emit = defineEmits<{ ${spec.events.map((e) => `${e.name}: [event: ${e.type}]`).join('; ')} }>()\n` : ''}${spec.slots.length ? `defineSlots<{ ${spec.slots.map((s) => `${s.name}?(props: { ${s.arg ? `${s.arg.name}: ${s.arg.type}` : ''} }): unknown`).join('; ')} }>()` : ''}

const controller = ${spec.controller.create}({
  ${spec.props.map((p) => `${p.name}: props.${p.name},`).join('\n  ')}
  ${spec.events.map((e) => `${e.option}: (event) => emit('${e.name}', event),`).join('\n  ')}
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const ${spec.mount} = useTemplateRef<HTMLElement>('${spec.mount}')

${spec.props.map((p) => `watch(() => props.${p.name}, (value) => controller.${p.sync}(value))`).join('\n')}
onMounted(() => controller.mount(${spec.mount}.value!${spec.controller.flush ? ', () => nextTick()' : ''}))
onBeforeUnmount(() => {
  unsubscribe()
  controller.destroy()
})
</script>

<template>
${indent(markup(spec.template, f), 2)}
</template>
`
}

// ---------------------------------------------------------------- Svelte 5

function svelte(spec) {
  const sv = (name) => (name === 'default' ? 'children' : name)
  const f = {
    literal: (s) => esc(s).replace(/[{}]/g, (c) => (c === '{' ? '&#123;' : '&#125;')),
    text: (e) => `{${e}}`,
    attrs: (p) => [
      ...p.attrs.map(([k, v]) => (v === '' && BOOLEAN.has(k) ? k : `${k}="${attrEsc(v)}"`)),
      ...(p.ref ? [`bind:this={${p.ref}}`] : []),
      ...p.binds.map(([k, v]) => `${k}={${v}}`),
      ...p.events.map(([k, v]) => `on${k}={() => ${v}}`),
      ...p.vars.map(([k, v]) => `style:${k}={${v}}`),
    ],
    each: (n) => `{#each ${n.list} as ${n.item} (${n.key})}\n${indent(markup(n.body, f), 2)}\n{/each}`,
    when: (n) => `{#if ${n.cond}}\n${indent(children(n.then, f), 2)}\n` + (n.else.length ? `{:else}\n${indent(children(n.else, f), 2)}\n` : '') + '{/if}',
    slot: (n) => !n.fallback.length ? `{@render ${sv(n.name)}?.(${n.arg ?? ''})}` : `{#if ${sv(n.name)}}\n  {@render ${sv(n.name)}(${n.arg ?? ''})}\n{:else}\n${indent(children(n.fallback, f), 2)}\n{/if}`,
    use: (n) => {
      const p = useParts(n)
      return `<${n.component.name} ${[...p.attrs.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.binds.map(([k, v]) => `${k}={${v}}`), ...p.events.map(([k, v]) => `on${lower(k)}={($event) => ${v}}`)].join(' ')} />`
    },
  }
  const types = spec.controller.types
  const propsType = [
    ...spec.props.map((p) => `${p.name}${opt(p)}: ${p.type}`),
    ...spec.events.map((e) => `on${lower(e.name)}?: (event: ${e.type}) => void`),
    ...spec.slots.map((s) => `${sv(s.name)}?: Snippet${s.arg ? `<[${s.arg.type}]>` : ''}`),
  ]
  return `<script lang="ts">
  // ${header(spec)}
  // ${spec.description}
  import { ${spec.controller.flush ? 'flushSync, ' : ''}onMount, untrack, type Snippet } from 'svelte'
  import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${usesOf(spec.template).map((c) => `  import ${c.name} from './${c.slug}.svelte'`).join('\n')}

  let { ${[...spec.props.map((p) => p.name), ...spec.events.map((e) => `on${lower(e.name)}`), ...spec.slots.map((s) => sv(s.name))].join(', ')} }: {
    ${propsType.join('\n    ')}
  } = $props()

  const controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: untrack(() => ${p.name}),`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (event) => on${lower(e.name)}?.(event),`).join('\n    ')}
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let ${spec.mount}: HTMLElement

  ${spec.props.map((p) => `$effect(() => controller.${p.sync}(${p.name}))`).join('\n  ')}
  onMount(() => {
    controller.mount(${spec.mount}${spec.controller.flush ? ', () => flushSync()' : ''})
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

${markup(spec.template, f)}
`
}

// ---------------------------------------------------------------- Solid 2

function solid(spec) {
  const N = spec.name
  // List items are keyed by id, so each row keeps its DOM when the list is rebuilt; Solid then
  // hands the row in as an accessor, read as \`item$()\` inside the row.
  const rows = []
  const x = (e) => rows.reduce((out, item) => out.replace(new RegExp(`(?<![.\\w$'"])${item}\\b(?![$'"])`, 'g'), `${item}$()`), e.replace(/\bstate\./g, 'state().'))
  const f = {
    // JSX drops whitespace at the edge of a text line, so edge spaces are kept as a string.
    literal: (s) => (/^\s|\s$/.test(s) ? `{'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'}` : esc(s).replace(/[{}]/g, (c) => `{'${c}'}`)),
    text: (e) => `{${x(e)}}`,
    attrs: (p) => [
      ...p.attrs.map(([k, v]) => `${k}="${attrEsc(v)}"`),
      ...(p.ref ? [`ref={${p.ref}}`] : []),
      ...p.binds.map(([k, v]) => `${k}={${x(v)}}`),
      ...p.events.map(([k, v]) => `on${REACT_EVENTS[k] ?? cap(k)}={() => ${x(v)}}`),
      ...(p.vars.length ? [`style={{ ${p.vars.map(([k, v]) => `'${k}': ${x(v)}`).join(', ')} }}`] : []),
    ],
    each: (n) => {
      const list = x(n.list)
      rows.push(n.item)
      const body = markup(n.body, f)
      rows.pop()
      return `<For each={${list}} keyed={(${n.item}: any) => ${n.key}}>\n  {(${n.item}$: () => any) => (\n${indent(body, 4)}\n  )}\n</For>`
    },
    when: (n) => `<Show when={${x(n.cond)}}${n.else.length ? ` fallback={${frag(n.else)}}` : ''}>\n${indent(children(n.then, f), 2)}\n</Show>`,
    slot: (n) => jsxSlot(n.arg ? { ...n, arg: x(n.arg) } : n, frag),
    use: (n) => {
      const p = useParts(n)
      return `<${n.component.name} ${[...p.attrs.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.binds.map(([k, v]) => `${k}={${x(v)}}`), ...p.events.map(([k, v]) => `on${cap(k)}={($event) => ${x(v)}}`)].join(' ')} />`
    },
  }
  const frag = (list) => (list.length === 1 && typeof list[0] === 'string' ? `'${list[0].replace(/'/g, "\\'")}'` : list.length === 1 && (list[0].t === 'el' || list[0].t === 'use') ? markup(list[0], f) : `<>\n${indent(children(list, f), 2)}\n</>`)
  const types = spec.controller.types
  return `// ${header(spec)}
// ${spec.description}
import { createEffect, createSignal, ${spec.controller.flush ? 'flush, ' : ''}For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${usesOf(spec.template).map((c) => `import { ${c.name} } from './${c.slug}'`).join('\n')}

export interface ${N}Props {
${spec.props.map((p) => `  ${p.name}${opt(p)}: ${p.type}`).join('\n')}
${spec.events.map((e) => `  on${cap(e.name)}?: (event: ${e.type}) => void`).join('\n')}
${spec.slots.map((s) => `  ${jsxSlotType(s, 'JSX.Element')}`).join('\n')}
}

export function ${N}(props: ${N}Props) {
  const controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: props.${p.name},`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (event) => props.on${cap(e.name)}?.(event),`).join('\n    ')}
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let ${spec.mount}!: HTMLElementTagNameMap['${findTag(spec.template, spec.mount)}']

${spec.props.map((p) => `  createEffect(() => props.${p.name}, (value) => controller.${p.sync}(value))`).join('\n')}
  onSettled(() => {
    controller.mount(${spec.mount}${spec.controller.flush ? ', () => flush()' : ''})
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
${indent(markup(spec.template, f), 4)}
  )
}
`
}

// ---------------------------------------------------------------- Angular

function angular(spec) {
  const N = spec.name
  const x = (e) => e.replace(/\bstate\./g, 'state().')
  const f = {
    literal: (s) => esc(s).replace(/[{}@]/g, (c) => `{{ '${c}' }}`),
    text: (e) => `{{ ${x(e)} }}`,
    attrs: (p) => [
      ...p.attrs.map(([k, v]) => (v === '' ? k : `${k}="${attrEsc(v)}"`)),
      ...p.binds.map(([k, v]) => (BOOLEAN.has(k) ? `[${k}]="${attrEsc(x(v))}"` : `[attr.${k}]="${attrEsc(x(v))}"`)),
      ...p.events.map(([k, v]) => `(${k})="${attrEsc(x(v))}"`),
      ...p.vars.map(([k, v]) => `[style.${k}]="${attrEsc(x(v))}"`),
    ],
    each: (n) => `@for (${n.item} of ${x(n.list)}; track ${n.key}) {\n${indent(markup(n.body, f), 2)}\n}`,
    when: (n) => `@if (${x(n.cond)}) {\n${indent(children(n.then, f), 2)}\n}` + (n.else.length ? ` @else {\n${indent(children(n.else, f), 2)}\n}` : ''),
    slot: (n) => !n.arg
      ? `<ng-content${n.name === 'default' ? '' : ` select="[slot=${n.name}]"`}>\n${indent(children(n.fallback, f), 2)}\n</ng-content>`
      : `@if (${n.name}Template(); as template) {\n  <ng-container *ngTemplateOutlet="template${n.arg ? `; context: { $implicit: ${n.arg} }` : ''}" />\n} @else {\n${indent(children(n.fallback, f), 2)}\n}`,
    use: (n) => {
      const p = useParts(n)
      return `<us-${n.component.slug} ${[...p.attrs.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.binds.map(([k, v]) => `[${k}]="${attrEsc(x(v))}"`), ...p.events.map(([k, v]) => `(${k})="${attrEsc(x(v))}"`)].join(' ')}></us-${n.component.slug}>`
    },
  }
  const types = spec.controller.types
  return `// ${header(spec)}
// ${spec.description}
${spec.slots.map((s) => `// ${s.name === 'default' ? 'Content' : `Slot "${s.name}"`}: ${s.arg ? `<ng-template #${s.name} let-${s.arg.name}>…</ng-template>` : s.name === 'default' ? 'children of <us-' + spec.slug + '>' : `an element with slot="${s.name}"`}`).join('\n')}
import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${usesOf(spec.template).map((c) => `import { ${c.name} } from './${c.slug}'`).join('\n')}

@Component({
  selector: 'us-${spec.slug}',
  imports: [${['NgTemplateOutlet', ...usesOf(spec.template).map((c) => c.name)].join(', ')}],
  host: { style: 'display: contents' },
  template: \`
${indent(markup(spec.template, f).replace(/`/g, '\\`'), 4)}
  \`,
})
export class ${N} {
${spec.props.map((p) => (p.optional ? `  readonly ${p.name} = input<${p.type}>()` : `  readonly ${p.name} = input.required<${p.type}>()`)).join('\n')}
${spec.events.map((e) => `  readonly ${e.name} = output<${e.type}>()`).join('\n')}
${spec.slots.filter((s) => s.arg).map((s) => `  readonly ${s.name}Template = contentChild<TemplateRef<${s.arg ? `{ $implicit: ${s.arg.type} }` : 'unknown'}>>('${s.name}')`).join('\n')}

  protected readonly controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: ${blank(p)},`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (event) => this.${e.name}.emit(event),`).join('\n    ')}
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
${spec.props.map((p) => `    effect(() => this.controller.${p.sync}(this.${p.name}()))`).join('\n')}
${spec.controller.flush ? '    const changes = inject(ChangeDetectorRef)\n' : ''}    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="${findSlot(spec.template, spec.mount)}"]')!${spec.controller.flush ? ', () => changes.detectChanges()' : ''}))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
`
}

/** Tag of the element carrying `ref`. */
function findTag(node, ref) {
  if (!node || typeof node === 'string') return
  if (node.t === 'el' && node.props.ref === ref) return node.tag
  for (const c of [...(node.children ?? []), node.body, ...(node.then ?? []), ...(node.else ?? []), ...(node.fallback ?? [])]) {
    const t = findTag(c, ref)
    if (t) return t
  }
}

/** data-slot of the element carrying `ref` (Angular finds the mount element by it). */
function findSlot(node, ref) {
  if (!node || typeof node === 'string') return
  if (node.t === 'el' && node.props.ref === ref) return node.props['data-slot']
  for (const c of [...(node.children ?? []), node.body, ...(node.then ?? []), ...(node.else ?? []), ...(node.fallback ?? [])]) {
    const s = findSlot(c, ref)
    if (s) return s
  }
}

// ---------------------------------------------------------------- Web Components

function web(spec) {
  const N = spec.name
  let id = 0
  // Emits DOM-building statements; returns the variable holding the node.
  // `u` collects update statements run whenever state (or the loop item) changes.
  function build(node, lines, u) {
    if (typeof node === 'string') {
      const v = `n${id++}`
      lines.push(`const ${v} = document.createTextNode(${JSON.stringify(node)})`)
      return v
    }
    const v = `n${id++}`
    switch (node.t) {
      case 'text':
        lines.push(`const ${v} = document.createTextNode('')`)
        u.push(`${v}.data = text(${node.expr})`)
        return v
      case 'el': {
        const p = parts(node.props)
        lines.push(SVG.has(node.tag) ? `const ${v} = document.createElementNS('http://www.w3.org/2000/svg', '${node.tag}')` : `const ${v} = document.createElement('${node.tag}')`)
        for (const [k, val] of p.attrs) lines.push(`${v}.setAttribute('${k}', ${JSON.stringify(val)})`)
        if (p.ref) lines.push(`${p.ref} = ${v}`)
        for (const [k, e] of p.binds) u.push(BOOLEAN.has(k) ? `${v}.toggleAttribute('${k}', Boolean(${e}))` : `attr(${v}, '${k}', ${e})`)
        for (const [k, e] of p.events) lines.push(`${v}.addEventListener('${k}', () => ${e})`)
        for (const [k, e] of p.vars) u.push(`${v}.style.setProperty('${k}', text(${e}))`)
        for (const c of node.children) lines.push(`${v}.append(${build(c, lines, u)})`)
        return v
      }
      case 'each': {
        const body = [], bu = []
        const child = build(node.body, body, bu)
        lines.push(`const ${v} = document.createComment('each')`)
        lines.push(`const ${v}list = keyed(${v}, (${node.item}: any) => ${node.key}, (${node.item}: any) => {
${indent(body.join('\n'), 2)}
  const update = (next: any) => {
    ${node.item} = next
${indent(bu.join('\n'), 4)}
  }
  update(${node.item})
  return { node: ${child}, update }
})`)
        u.push(`${v}list(${node.list})`)
        return v
      }
      case 'if': {
        const branch = (list) => {
          const b = [], bu = []
          const vars = list.map((c) => build(c, b, bu))
          return `() => {\n${indent(b.join('\n'), 2)}\n  return { nodes: [${vars.join(', ')}], update: () => {\n${indent(bu.join('\n'), 4)}\n  } }\n}`
        }
        lines.push(`const ${v} = document.createComment('if')`)
        lines.push(`const ${v}show = toggle(${v}, ${branch(node.then)}, ${node.else.length ? branch(node.else) : 'undefined'})`)
        u.push(`${v}show(Boolean(${node.cond}))`)
        return v
      }
      case 'use': {
        // Another uispace element: props are properties, set only when they change, so a
        // parent update never restarts the child's animations.
        const p = useParts(node)
        lines.push(`const ${v} = document.createElement('us-${node.component.slug}') as any`)
        for (const [k, val] of p.attrs) lines.push(`${v}.${k} = ${JSON.stringify(val)}`)
        for (const [k, e] of p.binds) u.push(`if (${v}.${k} !== (${e})) ${v}.${k} = ${e}`)
        for (const [k, e] of p.events) lines.push(`${v}.addEventListener('${lower(k)}', (ev: Event) => { const $event = (ev as CustomEvent).detail; ${e} })`)
        return v
      }
      case 'slot': {
        const fb = [], fu = []
        const vars = node.fallback.map((c) => build(c, fb, fu))
        lines.push(`const ${v} = document.createElement('span')`, `${v}.style.display = 'contents'`)
        lines.push(node.arg ? `const ${v}render = this.render${cap(node.name)}` : `const ${v}given = slotted(given, '${node.name}')\nconst ${v}render = ${v}given.length ? () => ${v}given : undefined`)
        lines.push(`const ${v}fallback = ${v}render ? undefined : (() => {\n${indent(fb.join('\n'), 2)}\n  ${v}.append(${vars.join(', ')})\n  return () => {\n${indent(fu.join('\n'), 4)}\n  }\n})()`)
        lines.push(`if (${v}render) ${v}.append(...[${v}render(${node.arg ?? ''})].flat())`)
        if (fu.length) u.push(`${v}fallback?.()`)
        return v
      }
    }
  }
  const lines = [], u = []
  const rootVar = build(spec.template, lines, u)
  const types = spec.controller.types
  return `// ${header(spec)}
// ${spec.description}
// <us-${spec.slug}>: set ${spec.props.map((p) => `\`${p.name}\``).join(', ')} as properties, listen for ${spec.events.map((e) => `"${lower(e.name)}"`).join(', ')} (the event's detail)${spec.slots.some((s) => !s.arg) ? `; children fill ${spec.slots.filter((s) => !s.arg).map((s) => (s.name === 'default' ? 'the content' : `slot="${s.name}"`)).join(', ')}` : ''}.
import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
${usesOf(spec.template).map((c) => `import { define${c.name} } from './${c.slug}'`).join('\n')}

export class ${N}Element extends HTMLElement {
${spec.slots.filter((s) => s.arg).map((s) => `  render${cap(s.name)}?: (${s.arg.name}: ${s.arg.type}) => Node | string`).join('\n')}
  #given?: Node[]
  #controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: ${blank(p)},`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (detail) => this.dispatchEvent(new CustomEvent('${lower(e.name)}', { detail })),`).join('\n    ')}
  })
  #unsubscribe?: () => void
${spec.props.map((p) => `
  #${p.name}${p.optional ? `?: ${p.type}` : `: ${p.type} = ${blank(p)}`}
  get ${p.name}(): ${p.type}${p.optional ? ' | undefined' : ''} { return this.#${p.name} }
  set ${p.name}(value: ${p.type}${p.optional ? ' | undefined' : ''}) {
    this.#${p.name} = value
    this.#controller.${p.sync}(value)
  }`).join('\n')}

  connectedCallback() {
    if (this.#unsubscribe) return
${usesOf(spec.template).map((c) => `    define${c.name}()`).join('\n')}
    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let ${spec.mount}!: HTMLElement
${indent(lines.join('\n'), 4)}
    const update = () => {
      state = controller.getState()
${indent(u.join('\n'), 6)}
    }
    update()
    this.replaceChildren(${rootVar})
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(${spec.mount}${spec.controller.flush ? ', () => {}' : ''})
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function define${N}(tag = 'us-${spec.slug}') {
  if (!customElements.get(tag)) customElements.define(tag, ${N}Element)
}
`
}

// ---------------------------------------------------------------- run

/** Drop the blank lines empty lists leave behind (no events, no slots, …). */
// Each emitter imports its framework's full toolkit; keep only what the file uses, so copied
// files pass strict checks such as noUnusedLocals.
const FRAMEWORK_MODULES = ['react', 'vue', 'svelte', 'solid-js', 'solid-js/web', '@angular/core']
const pruneImports = (code) => code.replace(/^(\s*)import \{([^}]*)\} from '([^']+)'\n/gm, (line, pad, names, from) => {
  const rest = code.replace(line, '')
  const framework = FRAMEWORK_MODULES.includes(from)
  // From a framework, any name; from elsewhere, only type imports (a value import may matter).
  const kept = names.split(',').map((n) => n.trim()).filter(Boolean).filter((n) => {
    if (!framework && !/^type\s/.test(n)) return true
    const id = n.replace(/^type\s+/, '').split(/\s+as\s+/).pop()
    return new RegExp(`\\b${id}\\b`).test(rest)
  })
  return kept.length ? `${pad}import { ${kept.join(', ')} } from '${from}'\n` : ''
})

// A component that never reads its state needs no subscription to it.
const pruneState = (code) => {
  const line = code.match(/^[ \t]*const state = useSyncExternalStore\([^\n]*\n/m)?.[0]
  return line && !/\bstate(\?\.|\.|\[)/.test(code.replace(line, '')) ? code.replace(line, '') : code
}

// Svelte 5: a variable named `state` makes `$state` read as that store's value in type
// checkers (svelte-check), so the Svelte files call their snapshot `view`.
const renameSvelteState = (code) => code.replace(/(?<![\w$.'"-])state(?=\s*(?:\.|\?\.|\[|=|\)))/g, 'view')

const tidy = (code) => pruneImports(pruneState(code))
  .replace(/^[ \t]+$/gm, '')
  .replace(/\n\n+(?=[ \t]*[}\]])/g, '\n')
  .replace(/\n{3,}/g, '\n\n')

const EMITTERS = { react: [react, 'tsx'], vue: [vue, 'vue'], svelte: [svelte, 'svelte'], solid: [solid, 'tsx'], angular: [angular, 'ts'], web: [web, 'ts'] }
// Open components live in registry/<slug>/ and generate to registry/generated/; Pro ones
// live in registry/pro/<slug>/ and generate to registry/pro/generated/, so the whole Pro
// folder can move to the private Pro repo in one piece.
let total = 0
for (const [base, target] of [[registry, out], [join(registry, 'pro'), join(registry, 'pro', 'generated')]]) {
  if (!existsSync(base)) continue
  const slugs = readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(base, d.name, `${d.name}.spec.mjs`))).map((d) => d.name)
  for (const slug of slugs) {
    const spec = (await import(pathToFileURL(join(base, slug, `${slug}.spec.mjs`)).href)).default
    spec.source = relative(root, join(base, slug, `${slug}.spec.mjs`))
    for (const [fw, [emit, ext]] of Object.entries(EMITTERS)) {
      mkdirSync(join(target, fw), { recursive: true })
      writeFileSync(join(target, fw, `${slug}.${ext}`), tidy(fw === 'svelte' ? renameSvelteState(emit(spec)) : emit(spec)))
    }
    total++
  }
}
console.log(`generated ${total} component(s) × ${Object.keys(EMITTERS).length} frameworks`)

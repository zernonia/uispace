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
// The root element carries its controller under Symbol.for('uispace'), which is how the agent
// bridge (@uispace/core/agent) finds every component on a page; a spec's `agent` key (a label,
// the actions an agent may call and what each does) rides along. No import, so nothing to shake.
const mark = (el, spec, self = 'controller') => {
  const base = spec.base ?? spec
  return `Reflect.set(${el}, Symbol.for('uispace'), { name: '${base.slug}', controller: ${self}${base.agent ? `, agent: ${JSON.stringify(base.agent).replace(/'/g, "\\'").replace(/"/g, "'")}` : ''} })`
}
// Angular and Web Components hear a component's event on its host element, where the browser's own
// event of that name (a radio's `change`, a field's `select`, a `copy`) would arrive too, without the
// component's data. A component that has such an event keeps the browser's one inside its root.
const BUBBLING = new Set(['change', 'input', 'select', 'submit', 'reset', 'copy', 'cut', 'paste', 'drop', 'click'])
const contain = (el, spec, n) => (spec.events ?? []).filter((e) => BUBBLING.has(e.name.toLowerCase())).map((e) => `\n${' '.repeat(n)}${el}.addEventListener('${e.name.toLowerCase()}', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })`).join('')
// What runs an action a person approves (a spec's `agent.confirm`) says so in the markup, so an
// agent that presses it is asked just as one that calls the action by name is. A button that gets there
// another way (a form's submit, a listener in `mount`) carries its own `data-agent-confirm` in the spec.
const CALLS = /\bcontroller\.(\w+)\(/g
function approved(node, confirm) {
  if (Array.isArray(node)) return node.map((n) => approved(n, confirm))
  if (!node || typeof node !== 'object' || !node.t) return node
  const out = { ...node }
  for (const k of ['children', 'then', 'else', 'fallback', 'body']) if (out[k]) out[k] = approved(out[k], confirm)
  if ((node.t === 'el' || node.t === 'prim') && !('data-agent-confirm' in node.props)) {
    const handlers = Object.entries(node.props).filter(([k]) => k === '@click' || (node.t === 'prim' && k === '@select')).map(([, v]) => v).join(';')
    const name = [...handlers.matchAll(CALLS)].map((m) => m[1]).find((n) => confirm[n])
    if (name) out.props = { ...node.props, 'data-agent-confirm': confirm[name] }
  }
  return out
}
const withMarks = (spec) => {
  const confirm = spec.agent?.confirm
  if (!confirm) return spec
  const parts = spec.parts && { ...spec.parts, root: approved(spec.parts.root, confirm), list: spec.parts.list.map((p) => ({ ...p, template: approved(p.template, confirm) })) }
  return { ...spec, template: approved(spec.template, confirm), ...(parts ? { parts } : {}) }
}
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

// ---------------------------------------------------------------- parts
// A spec with `parts` also generates a primitive: a Root that creates the controller and shares
// it, and one component per part that reads it, so people compose their own markup:
//   parts: { root: el('div', { 'data-slot': 'x', ref: 'root' }, [slot('default')]),
//            list: [{ name: 'Search', template: el(…) }, { name: 'Empty', template: …, slots: [{ name: 'default' }] }] }
// The controller finds its parts by data-slot inside the root (delegated listeners), so parts can
// appear later (in a popover) or not at all. A part can take props of its own
// ({ name: 'Item', props: [{ name: 'value', type: 'string' }] }), read in its template as
// `props.value`.
const reads = (node, name) => new RegExp(`\\b${name}\\b`).test(JSON.stringify(node))
/** What a part's template reads from the shared context. */
const ctxNames = (spec) => ['controller', 'state'].filter((n) => reads(spec.template, n))
function partSpecs(spec) {
  const root = { ...spec, role: 'root', base: spec, description: spec.parts.description ?? `${spec.name}'s root: holds the controller its parts share.`, name: `${spec.name}Root`, slug: `${spec.slug}-root`, template: spec.parts.root, slots: [{ name: 'default' }] }
  const list = spec.parts.list.map((p) => ({ ...spec, role: 'part', base: spec, part: p.name, description: p.description ?? `${spec.name}'s ${p.name.toLowerCase()}.`, name: `${spec.name}${p.name}`, slug: `${spec.slug}${kebab(p.name)}`, template: p.template, props: [], partProps: p.props ?? [], events: [], slots: p.slots ?? [] }))
  return [root, ...list]
}
/** The shared context, per framework (Angular and Web Components find the root instead). */
function contextFile(fw, spec) {
  const B = spec.name
  const head = `// ${header(spec)}\n// The context ${B}Root shares with its parts.\n`
  const types = `import type { ${spec.controller.create} } from '${spec.controller.from}'\n\ntype Controller = ReturnType<typeof ${spec.controller.create}>\ntype State = ReturnType<Controller['getState']>\n`
  const miss = 'throw new Error(`<' + B + '${part}> must be inside <' + B + 'Root>`)'
  const hook = (name, read) => `export function ${name}(part: string): ${B}ContextValue {\n  const value = ${read}\n  if (!value) ${miss}\n  return value\n}\n`
  const value = (stateType) => `export interface ${B}ContextValue {\n  controller: Controller\n  ${stateType}\n}\n`
  if (fw === 'react') return `'use client'\n${head}import { createContext, useContext } from 'react'\n${types}\n${value('state: State')}\nexport const ${B}Context = /* @__PURE__ */ createContext<${B}ContextValue | null>(null)\n\n${hook(`use${B}Context`, `useContext(${B}Context)`)}`
  if (fw === 'solid') return `${head}import { createContext, useContext } from 'solid-js'\n${types}\n${value('state: () => State')}\nexport const ${B}Context = /* @__PURE__ */ createContext<${B}ContextValue | null>(null)\n\n${hook(`use${B}Context`, `useContext(${B}Context)`)}`
  if (fw === 'vue') return `${head}import { inject, provide, type InjectionKey, type ShallowRef } from 'vue'\n${types}\n${value('state: Readonly<ShallowRef<State>>')}\nconst key: InjectionKey<${B}ContextValue> = Symbol('${B}')\n\nexport const provide${B}Context = (value: ${B}ContextValue) => provide(key, value)\n\n${hook(`use${B}Context`, 'inject(key, null)')}`
  if (fw === 'svelte') return `${head}import { getContext, setContext } from 'svelte'\n${types}\n${value('readonly state: State')}\nconst key = Symbol('${B}')\n\nexport const set${B}Context = (value: ${B}ContextValue) => setContext(key, value)\n\n${hook(`get${B}Context`, `getContext<${B}ContextValue | undefined>(key)`)}`
}
/** One import for the root and every part. */
function indexFile(fw, spec, specs) {
  const B = spec.name
  const head = `// ${header(spec)}\n// ${B} as parts: one import for the root and every part.\n`
  if (fw === 'vue' || fw === 'svelte') return `${head}${specs.map((s) => `export { default as ${s.name} } from './${s.slug}.${fw}'`).join('\n')}\nexport { ${fw === 'vue' ? 'use' : 'get'}${B}Context } from './${spec.slug}-context'\n`
  if (fw === 'react' || fw === 'solid') return `${head}${specs.map((s) => `export { ${s.name}, type ${s.name}Props } from './${s.slug}'`).join('\n')}\nexport { use${B}Context } from './${spec.slug}-context'\n`
  const imports = specs.map((s) => `import { ${fw === 'web' ? `${s.name}Element, define${s.name}` : s.name} } from './${s.slug}'`).join('\n')
  if (fw === 'angular') return `${head}${imports}\n\nexport { ${specs.map((s) => s.name).join(', ')} }\n/** Every part, for a component's imports. */\nexport const ${B}Parts = [${specs.map((s) => s.name).join(', ')}] as const\n`
  return `${head}${imports}\n\nexport { ${specs.map((s) => `${s.name}Element, define${s.name}`).join(', ')} }\n/** Registers <us-${spec.slug}-root> and its parts, the root first. */\nexport function define${B}Parts() {\n${specs.map((s) => `  define${s.name}()`).join('\n')}\n}\n`
}
// ---------------------------------------------------------------- markup emitters (JSX, Vue, Svelte, Angular)

function markup(node, f) {
  if (typeof node === 'string') return f.literal(node)
  switch (node.t) {
    case 'text': return f.text(node.expr)
    case 'each': return f.each(node)
    case 'if': return f.when(node)
    case 'slot': return f.slot(node)
    case 'use': return f.use(node)
    case 'prim': return f.prim(node)
    case 'el': {
      const p = parts(node.props)
      const open = [node.tag, ...f.attrs(p)].join(' ')
      const kids = node.children.map((c) => markup(c, f))
      const pre = f.before?.(node) ?? ''
      if (VOID.has(node.tag)) return `${pre}<${open} />`
      if (!kids.length) return `${pre}<${open}></${node.tag}>`
      const inline = kids.every((k) => !k.includes('\n')) && kids.join('').length < 60
      return pre + (inline ? `<${open}>${kids.join('')}</${node.tag}>` : `<${open}>\n${indent(kids.join('\n'), 2)}\n</${node.tag}>`)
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

// ---------------------------------------------------------------- UI SDK primitives
// The UI SDK parts a spec can use with prim(), so menus, popovers, radio groups and tabs take their
// focus, keyboard and ARIA from the primitive. Each part: its module; Angular's element and
// directive (a `*` directive is structural and takes its props as one options object); Web's
// element, and the native element it wraps when focus belongs on one.
const PRIMS = {
  Popover: { mod: 'popover', ng: ['ng-container', 'uiPopover'], web: ['ui-popover'] },
  PopoverTrigger: { mod: 'popover', ng: ['button', 'uiPopoverTrigger'], web: ['ui-popover-trigger', 'button'] },
  PopoverContent: { mod: 'popover', ng: ['div', '*uiPopoverContent'], web: ['ui-popover-content'] },
  PopoverClose: { mod: 'popover', ng: ['button', 'uiPopoverClose'], web: ['ui-popover-close', 'button'] },
  PopoverTitle: { mod: 'popover', ng: ['h2', 'uiPopoverTitle'], web: ['ui-popover-title'] },
  Menu: { mod: 'menu', ng: ['ng-container', 'uiMenu'], web: ['ui-menu'] },
  MenuTrigger: { mod: 'menu', ng: ['button', 'uiMenuTrigger'], web: ['ui-menu-trigger', 'button'] },
  MenuContent: { mod: 'menu', ng: ['div', '*uiMenuContent'], web: ['ui-menu-content'] },
  MenuItem: { mod: 'menu', ng: ['div', 'uiMenuItem'], web: ['ui-menu-item'] },
  RadioGroup: { mod: 'radio', ng: ['div', 'uiRadioGroup'], web: ['ui-radio-group'] },
  Radio: { mod: 'radio', ng: ['button', 'uiRadio'], web: ['ui-radio'] },
  RadioIndicator: { mod: 'radio', ng: ['span', 'uiRadioIndicator'], web: ['ui-radio-indicator'] },
  Tabs: { mod: 'tabs', ng: ['div', 'uiTabs'], web: ['ui-tabs'] },
  TabsList: { mod: 'tabs', ng: ['div', 'uiTabsList'], web: ['ui-tabs-list'] },
  TabsTab: { mod: 'tabs', ng: ['button', 'uiTabsTab'], web: ['ui-tabs-tab', 'button'] },
  TabsPanel: { mod: 'tabs', ng: ['div', 'uiTabsPanel'], web: ['ui-tabs-panel'] },
  TabsIndicator: { mod: 'tabs', ng: ['span', 'uiTabsIndicator'], web: ['ui-tabs-indicator'] },
  SegmentedControl: { mod: 'segmented-control', ng: ['div', 'uiSegmentedControl'], web: ['ui-segmented-control'] },
  SegmentedControlItem: { mod: 'segmented-control', ng: ['button', 'uiSegmentedControlItem'], web: ['ui-segmented-control-item'] },
  SegmentedControlIndicator: { mod: 'segmented-control', ng: ['span', 'uiSegmentedControlIndicator'], web: ['ui-segmented-control-indicator'] },
  Tree: { mod: 'tree', ng: ['div', 'uiTree'], web: ['ui-tree'] },
  TreeItem: { mod: 'tree', ng: ['div', 'uiTreeItem'], web: ['ui-tree-item'] },
  TreeItemLabel: { mod: 'tree', ng: ['span', 'uiTreeItemLabel'], web: ['ui-tree-item-label'] },
  TreeItemIndicator: { mod: 'tree', ng: ['span', 'uiTreeItemIndicator'], web: ['ui-tree-item-indicator'] },
  NavigationMenu: { mod: 'navigation-menu', ng: ['nav', 'uiNavigationMenu'], web: ['ui-navigation-menu'] },
  NavigationMenuList: { mod: 'navigation-menu', ng: ['ul', 'uiNavigationMenuList'], web: ['ui-navigation-menu-list'] },
  NavigationMenuItem: { mod: 'navigation-menu', ng: ['li', 'uiNavigationMenuItem'], web: ['ui-navigation-menu-item'] },
  NavigationMenuTrigger: { mod: 'navigation-menu', ng: ['button', 'uiNavigationMenuTrigger'], web: ['ui-navigation-menu-trigger', 'button'] },
  NavigationMenuContent: { mod: 'navigation-menu', ng: ['div', '*uiNavigationMenuContent'], web: ['ui-navigation-menu-content'] },
  NavigationMenuLink: { mod: 'navigation-menu', ng: ['a', 'uiNavigationMenuLink'], web: ['ui-navigation-menu-link', 'a'] },
  NavigationMenuViewport: { mod: 'navigation-menu', ng: ['div', '*uiNavigationMenuViewport'], web: ['ui-navigation-menu-viewport'] },
}
const primOf = (n) => PRIMS[n.name] ?? (() => { throw new Error(`prim('${n.name}'): not in PRIMS (scripts/generate.mjs)`) })()
/** The primitives a template uses, by module: { popover: ['Popover', 'PopoverTrigger'] }. */
function primsOf(node, out = {}) {
  if (!node || typeof node === 'string') return out
  if (node.t === 'prim') { const m = primOf(node).mod; out[m] = [...new Set([...(out[m] ?? []), node.name])].sort() }
  for (const c of [...(node.children ?? []), ...(node.then ?? []), ...(node.else ?? []), ...(node.fallback ?? []), ...(node.body ? [node.body] : [])]) primsOf(c, out)
  return out
}
const primImports = (spec, fw) => Object.entries(primsOf(spec.template)).map(([m, names]) => `import { ${names.join(', ')} } from '@ui-sdk/${fw}/${m}'`).join('\n')
// The element's own attributes (they land on the DOM element) as against the primitive's props.
const DOM_ATTRS = new Set(['type', 'id', 'class', 'title', 'role', 'tabindex', 'style', 'href', 'hidden'])
const isDomAttr = (k) => k.includes('-') || DOM_ATTRS.has(k)
/** A prim's props, split: element attributes, primitive props, events (`$value` = the new value). */
function primParts(n) {
  const p = parts(n.props)
  if (p.ref) throw new Error(`prim('${n.name}'): no ref on a primitive part; put it on an element inside`)
  return {
    vars: p.vars,
    attrs: p.attrs.filter(([k]) => isDomAttr(k)), binds: p.binds.filter(([k]) => isDomAttr(k)),
    props: p.attrs.filter(([k]) => !isDomAttr(k)), bound: p.binds.filter(([k]) => !isDomAttr(k)),
    events: p.events,
  }
}
const primKids = (n, f) => n.children.map((c) => markup(c, f))
// Short children stay on one line, as an element's do, so text isn't padded with line breaks.
const wrapTag = (name, open, kids) => (!kids.length ? `<${open}></${name}>` : kids.every((k) => !k.includes('\n')) && kids.join('').length < 60 ? `<${open}>${kids.join('')}</${name}>` : `<${open}>\n${indent(kids.join('\n'), 2)}\n</${name}>`)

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
    prim: (n) => {
      const p = primParts(n)
      const open = [n.name, ...f.attrs({ attrs: p.attrs, binds: p.binds, events: [], vars: p.vars }), ...p.props.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.bound.map(([k, v]) => `${k}={${v}}`), ...p.events.map(([k, v]) => `on${cap(k)}={($value: any) => ${v}}`)].join(' ')
      return wrapTag(n.name, open, primKids(n, f))
    },
  }
  const frag = (list) => (list.length === 1 && typeof list[0] === 'string' ? `'${list[0].replace(/'/g, "\\'")}'` : list.length === 1 && (list[0].t === 'el' || list[0].t === 'use' || list[0].t === 'prim') ? markup(list[0], f) : `<>\n${indent(children(list, f), 2)}\n</>`)
  const types = spec.controller.types
  const B = spec.base?.name
  const part = spec.role === 'part'
  // A part may start with a condition or a list: JSX needs one element at the top.
  const body = spec.template.t === 'el' ? markup(spec.template, f) : `<>\n${indent(markup(spec.template, f), 2)}\n</>`
  return `'use client'
// ${header(spec)}
// ${spec.description}
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
${spec.controller.flush && !part ? "import { flushSync } from 'react-dom'\n" : ''}${part ? '' : `import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'\n`}${spec.role ? `import { ${part ? `use${B}Context` : `${B}Context`} } from './${spec.base.slug}-context'\n` : ''}${usesOf(spec.template).map((c) => `import { ${c.name} } from './${c.slug}'`).join('\n')}
${primImports(spec, 'react')}

export interface ${N}Props {
${[...spec.props, ...(spec.partProps ?? [])].map((p) => `  ${p.name}${opt(p)}: ${p.type}`).join('\n')}
${spec.events.map((e) => `  on${cap(e.name)}?: (event: ${e.type}) => void`).join('\n')}
${spec.slots.map((s) => `  ${jsxSlotType(s, 'ReactNode')}`).join('\n')}
${spec.rootClass ? '  /** Added to the root element\'s classes. */\n  className?: string' : ''}
}

export function ${N}(${part && !spec.slots.length && !spec.partProps.length ? '' : `props: ${N}Props`}) {
${part ? `  const { ${ctxNames(spec).join(', ')} } = use${B}Context('${spec.part}')

  return (
${indent(body, 4)}
  )
}
` : `  const [controller] = useState(() => ${spec.controller.create}({ ${spec.props.map((p) => `${p.name}: props.${p.name}`).join(', ')} }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const ${spec.mount} = useRef<HTMLElementTagNameMap['${findTag(spec.template, spec.mount)}']>(null)

${spec.events.length ? `  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ ${spec.events.map((e) => `${e.option}: props.on${cap(e.name)}`).join(', ')} })
  })
` : ''}${spec.props.map((p) => `  useEffect(() => controller.${p.sync}(props.${p.name}), [controller, props.${p.name}])`).join('\n')}
  useEffect(() => {
    ${mark(`${spec.mount}.current!`, spec)}
    controller.mount(${spec.mount}.current!${spec.controller.flush ? ', () => flushSync(() => {})' : ''})
    return () => controller.destroy()
  }, [controller])

  return (
${indent(spec.role === 'root' ? `<${B}Context.Provider value={{ controller, state }}>\n${indent(body, 2)}\n</${B}Context.Provider>` : body, 4)}
  )
}
`}`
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
    prim: (n) => {
      const p = primParts(n)
      const open = [n.name, ...f.attrs({ attrs: p.attrs, binds: p.binds, events: [], vars: p.vars }), ...p.props.map(([k, v]) => `${kebab(k)}="${attrEsc(v)}"`), ...p.bound.map(([k, v]) => `:${kebab(k)}="${exprEsc(v)}"`), ...p.events.map(([k, v]) => `@${kebab(k)}="($value: any) => ${exprEsc(v)}"`)].join(' ')
      return wrapTag(n.name, open, primKids(n, f))
    },
  }
  const types = spec.controller.types
  const B = spec.base?.name
  if (spec.role === 'part') return `<script setup lang="ts">
// ${header(spec)}
// ${spec.description}
import { use${B}Context } from './${spec.base.slug}-context'
${usesOf(spec.template).map((c) => `import ${c.name} from './${c.slug}.vue'`).join('\n')}
${primImports(spec, 'vue')}
${spec.partProps.length ? (() => { const flags = spec.partProps.filter((p) => p.optional && p.type === 'boolean'); const list = `defineProps<{ ${spec.partProps.map((p) => `${p.name}${opt(p)}: ${p.type}`).join('; ')} }>()`; return `${reads(spec.template, 'props') ? 'const props = ' : ''}${flags.length ? `withDefaults(${list}, { ${flags.map((p) => `${p.name}: undefined`).join(', ')} })` : list}\n` })() : ''}${spec.slots.length ? `defineSlots<{ ${spec.slots.map((s) => `${s.name}?(props: { ${s.arg ? `${s.arg.name}: ${s.arg.type}` : ''} }): unknown`).join('; ')} }>()\n` : ''}
const { ${ctxNames(spec).join(', ')} } = use${B}Context('${spec.part}')
</script>

<template>
${indent(markup(spec.template, f), 2)}
</template>
`
  return `<script setup lang="ts">
// ${header(spec)}
// ${spec.description}
import { ${spec.controller.flush ? 'nextTick, ' : ''}onBeforeUnmount, onMounted, shallowRef, useTemplateRef, watch } from 'vue'
import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${spec.role === 'root' ? `import { provide${B}Context } from './${spec.base.slug}-context'\n` : ''}${usesOf(spec.template).map((c) => `import ${c.name} from './${c.slug}.vue'`).join('\n')}
${primImports(spec, 'vue')}

${(() => { const flags = spec.props.filter((p) => p.optional && p.type === 'boolean'); const list = `defineProps<{ ${spec.props.map((p) => `${p.name}${opt(p)}: ${p.type}`).join('; ')} }>()`; return flags.length ? `// Vue turns a missing boolean into false; undefined keeps the controller's default.\nconst props = withDefaults(${list}, { ${flags.map((p) => `${p.name}: undefined`).join(', ')} })` : `const props = ${list}` })()}
${spec.events.length ? `const emit = defineEmits<{ ${spec.events.map((e) => `${e.name}: [event: ${e.type}]`).join('; ')} }>()\n` : ''}${spec.slots.length ? `defineSlots<{ ${spec.slots.map((s) => `${s.name}?(props: { ${s.arg ? `${s.arg.name}: ${s.arg.type}` : ''} }): unknown`).join('; ')} }>()` : ''}

const controller = ${spec.controller.create}({
  ${spec.props.map((p) => `${p.name}: props.${p.name},`).join('\n  ')}
  ${spec.events.map((e) => `${e.option}: (event) => emit('${e.name}', event),`).join('\n  ')}
})
const state = shallowRef(controller.getState())
const unsubscribe = controller.subscribe(() => (state.value = controller.getState()))
const ${spec.mount} = useTemplateRef<HTMLElement>('${spec.mount}')
${spec.role === 'root' ? `provide${B}Context({ controller, state })\n` : ''}
${spec.props.map((p) => `watch(() => props.${p.name}, (value) => controller.${p.sync}(value))`).join('\n')}
onMounted(() => {
  ${mark(`${spec.mount}.value!`, spec)}
  controller.mount(${spec.mount}.value!${spec.controller.flush ? ', () => nextTick()' : ''})
})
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

// Roles svelte-check counts as interactive (ARIA widgets). An element outside them that still takes
// focus does so on purpose: a chart or map you walk with the arrows (role application), a canvas
// with keyboard tools, or a region that scrolls, which keyboard users must be able to reach
// (WCAG 2.1.1). Svelte flags every one, so the Svelte files say so where it happens.
const WIDGET_ROLES = new Set(['button', 'checkbox', 'combobox', 'gridcell', 'link', 'listbox', 'menu', 'menubar', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'option', 'radio', 'radiogroup', 'scrollbar', 'searchbox', 'separator', 'slider', 'spinbutton', 'switch', 'tab', 'tablist', 'textbox', 'tree', 'treegrid', 'treeitem'])
const FOCUSABLE_TAGS = new Set(['a', 'button', 'input', 'select', 'textarea', 'summary'])

function svelte(spec) {
  const sv = (name) => (name === 'default' ? 'children' : name)
  const f = {
    before: (node) =>
      (node.props?.tabindex === '0' && !FOCUSABLE_TAGS.has(node.tag) && !WIDGET_ROLES.has(node.props.role) ? '<!-- svelte-ignore a11y_no_noninteractive_tabindex -->\n' : '') +
      // The captions track is there when a captions file is given ({#if}), which svelte-check can't see.
      (node.tag === 'video' ? '<!-- svelte-ignore a11y_media_has_caption -->\n' : ''),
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
    prim: (n) => {
      const p = primParts(n)
      // A component takes no style: directive, so its CSS variables go in a style string.
      const style = p.vars.length ? [`style={\`${p.vars.map(([k, v]) => `${k}: \${${v}}`).join('; ')}\`}`] : []
      const open = [n.name, ...f.attrs({ attrs: p.attrs, binds: p.binds, events: [], vars: [] }), ...style, ...p.props.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.bound.map(([k, v]) => `${k}={${v}}`), ...p.events.map(([k, v]) => `on${cap(k)}={($value: any) => ${v}}`)].join(' ')
      return wrapTag(n.name, open, primKids(n, f))
    },
  }
  const types = spec.controller.types
  const propsType = [
    ...spec.props.map((p) => `${p.name}${opt(p)}: ${p.type}`),
    ...spec.events.map((e) => `on${lower(e.name)}?: (event: ${e.type}) => void`),
    ...spec.slots.map((s) => `${sv(s.name)}?: Snippet${s.arg ? `<[${s.arg.type}]>` : ''}`),
  ]
  const B = spec.base?.name
  if (spec.role === 'part') {
    const used = ctxNames(spec)
    return `<script lang="ts">
  // ${header(spec)}
  // ${spec.description}
${spec.slots.length ? "  import type { Snippet } from 'svelte'\n" : ''}  import { get${B}Context } from './${spec.base.slug}-context'
${usesOf(spec.template).map((c) => `  import ${c.name} from './${c.slug}.svelte'`).join('\n')}
${indent(primImports(spec, 'svelte'), 2)}
${spec.slots.length || spec.partProps.length ? `  let { ${[...spec.slots.map((s) => sv(s.name)), ...(spec.partProps.length ? ['...props'] : [])].join(', ')} }: {\n    ${[...spec.partProps.map((p) => `${p.name}${opt(p)}: ${p.type}`), ...propsType].join('\n    ')}\n  } = $props()\n` : ''}
  const context = get${B}Context('${spec.part}')
${used.includes('controller') ? '  const controller = context.controller\n' : ''}${used.includes('state') ? '  let state = $derived(context.state)\n' : ''}</script>

${markup(spec.template, f)}
`
  }
  return `<script lang="ts">
  // ${header(spec)}
  // ${spec.description}
  import { ${spec.controller.flush ? 'flushSync, ' : ''}onMount, untrack, type Snippet } from 'svelte'
  import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
${spec.role === 'root' ? `  import { set${B}Context } from './${spec.base.slug}-context'\n` : ''}${usesOf(spec.template).map((c) => `  import ${c.name} from './${c.slug}.svelte'`).join('\n')}
${indent(primImports(spec, 'svelte'), 2)}

  let { ${[...spec.props.map((p) => p.name), ...spec.events.map((e) => `on${lower(e.name)}`), ...spec.slots.map((s) => sv(s.name)), ...(spec.rootClass ? ['class: className'] : [])].join(', ')} }: {
    ${[...propsType, ...(spec.rootClass ? ['class?: string'] : [])].join('\n    ')}
  } = $props()

  const controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: untrack(() => ${p.name}),`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (event) => on${lower(e.name)}?.(event),`).join('\n    ')}
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let ${spec.mount}: HTMLElement
${spec.role === 'root' ? `  set${B}Context({ controller, get state() { return (state) } })\n` : ''}
  ${spec.props.map((p) => `$effect(() => controller.${p.sync}(${p.name}))`).join('\n  ')}
  onMount(() => {
    ${mark(spec.mount, spec)}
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
    prim: (n) => {
      const p = primParts(n)
      const open = [n.name, ...f.attrs({ attrs: p.attrs, binds: p.binds, events: [], vars: p.vars }), ...p.props.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.bound.map(([k, v]) => `${k}={${x(v)}}`), ...p.events.map(([k, v]) => `on${cap(k)}={($value: any) => ${x(v)}}`)].join(' ')
      return wrapTag(n.name, open, primKids(n, f))
    },
  }
  const frag = (list) => (list.length === 1 && typeof list[0] === 'string' ? `'${list[0].replace(/'/g, "\\'")}'` : list.length === 1 && (list[0].t === 'el' || list[0].t === 'use' || list[0].t === 'prim') ? markup(list[0], f) : `<>\n${indent(children(list, f), 2)}\n</>`)
  const types = spec.controller.types
  const B = spec.base?.name
  const part = spec.role === 'part'
  const body = markup(spec.template, f)
  return `// ${header(spec)}
// ${spec.description}
import { createEffect, createSignal, ${spec.controller.flush ? 'flush, ' : ''}For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
${part ? '' : `import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'\n`}${spec.role ? `import { ${part ? `use${B}Context` : `${B}Context`} } from './${spec.base.slug}-context'\n` : ''}${usesOf(spec.template).map((c) => `import { ${c.name} } from './${c.slug}'`).join('\n')}
${primImports(spec, 'solid')}

export interface ${N}Props {
${[...spec.props, ...(spec.partProps ?? [])].map((p) => `  ${p.name}${opt(p)}: ${p.type}`).join('\n')}
${spec.events.map((e) => `  on${cap(e.name)}?: (event: ${e.type}) => void`).join('\n')}
${spec.slots.map((s) => `  ${jsxSlotType(s, 'JSX.Element')}`).join('\n')}
${spec.rootClass ? '  /** Added to the root element\'s classes. */\n  class?: string' : ''}
}

export function ${N}(${part && !spec.slots.length && !spec.partProps.length ? '' : `props: ${N}Props`}) {
${part ? `  const { ${ctxNames(spec).join(', ')} } = use${B}Context('${spec.part}')

  return (
${indent(body, 4)}
  )
}
` : `  const controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: props.${p.name},`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (event) => props.on${cap(e.name)}?.(event),`).join('\n    ')}
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let ${spec.mount}!: HTMLElementTagNameMap['${findTag(spec.template, spec.mount)}']

${spec.props.map((p) => `  createEffect(() => props.${p.name}, (value) => controller.${p.sync}(value))`).join('\n')}
  onSettled(() => {
    ${mark(spec.mount, spec)}
    controller.mount(${spec.mount}${spec.controller.flush ? ', () => flush()' : ''})
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
${indent(spec.role === 'root' ? `<${B}Context value={{ controller, state }}>\n${indent(body, 2)}\n</${B}Context>` : body, 4)}
  )
}
`}`
}

// ---------------------------------------------------------------- Angular

function angular(spec) {
  const N = spec.name
  // A part's own props are signal inputs.
  const x = (e) => e.replace(/\bstate\./g, 'state().').replace(/\bprops\.(\w+)/g, '$1()')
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
    prim: (n) => {
      const p = primParts(n)
      const [tag, dir] = primOf(n).ng
      if (tag === 'ng-container' && (p.attrs.length || p.binds.length)) throw new Error(`prim('${n.name}'): Angular puts it on <ng-container>, which takes no attributes`)
      // A menu's action hands over an object in Angular, the value itself elsewhere.
      const ev = (v, k) => attrEsc(x(v).replace(/\$value\b/g, k === 'action' ? '$any($event).value' : '$any($event)'))
      const own = f.attrs({ attrs: p.attrs, binds: p.binds, events: [], vars: p.vars })
      const head = dir.startsWith('*')
        ? [(p.props.length || p.bound.length) ? `${dir}="{ ${[...p.props.map(([k, v]) => `${k}: '${v.replace(/'/g, "\\'")}'`), ...p.bound.map(([k, v]) => `${k}: ${x(v)}`)].join(', ')} }"` : dir]
        : [dir, ...p.props.map(([k, v]) => `${k}="${attrEsc(v)}"`), ...p.bound.map(([k, v]) => `[${k}]="${attrEsc(x(v))}"`)]
      const open = [tag, ...head, ...own, ...p.events.map(([k, v]) => `(${k})="${ev(v, k)}"`)].join(' ')
      return wrapTag(tag, open, primKids(n, f))
    },
  }
  const types = spec.controller.types
  const part = spec.role === 'part'
  const R = spec.base ? `${spec.base.name}Root` : ''
  return `// ${header(spec)}
// ${spec.description}
${spec.slots.map((s) => `// ${s.name === 'default' ? 'Content' : `Slot "${s.name}"`}: ${s.arg ? `<ng-template #${s.name} let-${s.arg.name}>…</ng-template>` : s.name === 'default' ? 'children of <us-' + spec.slug + '>' : `an element with slot="${s.name}"`}`).join('\n')}
${part ? `// Goes inside <us-${spec.base.slug}-root>, which it shares the controller with.\n` : ''}import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
${part ? `import { ${R} } from './${spec.base.slug}-root'\n` : `import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'\n`}${usesOf(spec.template).map((c) => `import { ${c.name} } from './${c.slug}'`).join('\n')}
${primImports(spec, 'angular')}

@Component({
  selector: 'us-${spec.slug}',
  imports: [${['NgTemplateOutlet', ...usesOf(spec.template).map((c) => c.name), ...Object.values(primsOf(spec.template)).flat()].join(', ')}],
  host: { style: 'display: contents' },
  template: \`
${indent(markup(spec.template, f).replace(/`/g, '\\`'), 4)}
  \`,
})
export class ${N} {
${spec.props.map((p) => (p.optional ? `  readonly ${p.name} = input<${p.type}>()` : `  readonly ${p.name} = input.required<${p.type}>()`)).join('\n')}
${spec.events.map((e) => `  readonly ${e.name} = output<${e.type}>()`).join('\n')}
${spec.rootClass ? "  /** The class on <us-" + spec.slug + ">, added to the root element's (the host lays out as display: contents). */\n  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })" : ''}
${spec.slots.filter((s) => s.arg).map((s) => `  readonly ${s.name}Template = contentChild<TemplateRef<${s.arg ? `{ $implicit: ${s.arg.type} }` : 'unknown'}>>('${s.name}')`).join('\n')}
${part ? `${spec.partProps.map((p) => (p.optional ? `  readonly ${p.name} = input<${p.type}>()` : `  readonly ${p.name} = input.required<${p.type}>()`)).join('\n')}
${ctxNames(spec).map((n) => `  protected readonly ${n} = inject(${R}).${n}`).join('\n')}
}
` : `
  ${spec.role === 'root' ? '/** Shared with the parts inside. */\n  readonly' : 'protected readonly'} controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: ${blank(p)},`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (event) => this.${e.name}.emit(event),`).join('\n    ')}
  })
  ${spec.role === 'root' ? 'readonly' : 'protected readonly'} state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
${spec.props.map((p) => `    effect(() => this.controller.${p.sync}(this.${p.name}()))`).join('\n')}
${spec.controller.flush ? '    const changes = inject(ChangeDetectorRef)\n' : ''}    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="${findSlot(spec.template, spec.mount)}"]')!
      ${mark('el', spec, 'this.controller')}${contain('el', spec, 6)}
      this.controller.mount(el${spec.controller.flush ? ', () => changes.detectChanges()' : ''})
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
`}`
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
      case 'prim': {
        // A UI SDK element; when focus belongs on a native element (a trigger's button), it wraps
        // one, which takes the element attributes and the children.
        const p = primParts(node)
        const [tag, wrap] = primOf(node).web
        lines.push(`const ${v} = document.createElement('${tag}')`)
        const host = wrap ? `${v}w` : v
        if (wrap) lines.push(`const ${host} = document.createElement('${wrap}')`, `${v}.append(${host})`)
        for (const [k, val] of p.attrs) lines.push(`${host}.setAttribute('${k}', ${JSON.stringify(val)})`)
        for (const [k, e] of p.binds) u.push(`attr(${host}, '${k}', ${e})`)
        for (const [k, e] of p.vars) u.push(`${host}.style.setProperty('${k}', text(${e}))`)
        for (const [k, val] of p.props) lines.push(`${v}.setAttribute('${kebab(k)}', ${JSON.stringify(val)})`)
        for (const [k, e] of p.events) lines.push(`${v}.addEventListener('${lower(k)}', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; ${e} })`)
        for (const c of node.children) lines.push(`${host}.append(${build(c, lines, u)})`)
        // A prop the element has (items, value, expanded) is set as a property, so lists and objects
        // arrive whole; anything else as an attribute. After the children are drawn, so a tree given
        // `items` finds its own rows rather than drawing some.
        // A property is set once the element's own event has finished: set during it (a valuechange
        // the controller answers), it would count as a call from outside and not as the user's.
        for (const [k, e] of p.bound) u.push(`if ('${k}' in ${v}) { const ${v}$${k} = ${e}; queueMicrotask(() => { if ((${v} as any).${k} !== ${v}$${k}) (${v} as any).${k} = ${v}$${k} }) } else attr(${v}, '${kebab(k)}', ${e})`)
        return v
      }
      case 'slot': {
        const fb = [], fu = []
        const vars = node.fallback.map((c) => build(c, fb, fu))
        lines.push(`const ${v} = document.createElement('span')`, `${v}.style.display = 'contents'`)
        lines.push(node.arg ? `const ${v}render = this.render${cap(node.name)}` : `const ${v}given = slotted(given, '${node.name}')\nconst ${v}render = ${v}given.length ? () => ${v}given : undefined`)
        lines.push(`const ${v}fallback = ${v}render ? undefined : (() => {\n${indent(fb.join('\n'), 2)}\n  ${v}.append(${vars.join(', ')})\n  return () => {\n${indent(fu.join('\n'), 4)}\n  }\n})()`)
        // A slot that passes a value is drawn again when it changes (a column's count, say).
        if (node.arg) {
          lines.push(`let ${v}last: unknown`)
          u.push(`if (${v}render && ${v}last !== (${node.arg})) {\n  ${v}last = ${node.arg}\n  ${v}.replaceChildren(...[${v}render(${node.arg})].flat())\n}`)
        }
        else lines.push(`if (${v}render) ${v}.append(...[${v}render()].flat())`)
        if (fu.length) u.push(`${v}fallback?.()`)
        return v
      }
    }
  }
  const lines = [], u = []
  // A part's own props are the element's properties.
  const own = (node) => JSON.parse(JSON.stringify(node).replace(/\bprops\.(\w+)/g, 'this.$1'))
  const rootVar = build(spec.role === 'part' ? own(spec.template) : spec.template, lines, u)
  const types = spec.controller.types
  if (spec.role === 'part') {
    const pp = spec.partProps
    const props = pp.map((p) => `
  #${p.name}?: ${p.type}
  get ${p.name}(): ${p.type}${p.optional ? ' | undefined' : ''} { return this.#${p.name} ?? ${p.type === 'boolean' ? `this.hasAttribute('${kebab(p.name)}')` : p.type === 'number' ? `Number(this.getAttribute('${kebab(p.name)}') ?? 0)` : `(this.getAttribute('${kebab(p.name)}') ?? ${p.optional ? 'undefined' : "''"}) as ${p.type}`} }
  set ${p.name}(value: ${p.type}${p.optional ? ' | undefined' : ''}) {
    this.#${p.name} = value
    this.#update?.()
  }`).join('\n')
    const R = `${spec.base.name}RootElement`
    return `// ${header(spec)}
// ${spec.description}
// <us-${spec.slug}>: a part of <us-${spec.base.slug}-root>, which it shares the controller with${spec.slots.some((s) => !s.arg) ? '; children fill the content' : ''}.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
${Object.keys(primsOf(spec.template)).map((m) => `import '@ui-sdk/web/${m}'\n`).join('')}import type { ${R} } from './${spec.base.slug}-root'

export class ${N}Element extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
${pp.length ? `  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = [${pp.map((p) => `'${kebab(p.name)}'`).join(', ')}]
  attributeChangedCallback() {
    this.#update?.()
  }
${props}
` : ''}
  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<${R}>('us-${spec.base.slug}-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
${indent(lines.join('\n'), 4)}
    const update = () => {
      state = controller.getState()
${indent(u.join('\n'), 6)}
    }
    // Placed first, so a part that is only a condition (shown while open) has a parent to draw into.
    this.replaceChildren(${rootVar})
    update()
    this.#unsubscribe = controller.subscribe(update)${pp.length ? '\n    this.#update = update' : ''}
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined${pp.length ? '\n    this.#update = undefined' : ''}
  }
}

export function define${N}(tag = 'us-${spec.slug}') {
  if (!customElements.get(tag)) customElements.define(tag, ${N}Element)
}
`
  }
  return `// ${header(spec)}
// ${spec.description}
// <us-${spec.slug}>: set ${spec.props.map((p) => `\`${p.name}\``).join(', ')} as properties, listen for ${spec.events.map((e) => `"${lower(e.name)}"`).join(', ')} (the event's detail)${spec.slots.some((s) => !s.arg) ? `; children fill ${spec.slots.filter((s) => !s.arg).map((s) => (s.name === 'default' ? 'the content' : `slot="${s.name}"`)).join(', ')}` : ''}.
import { ${[spec.controller.create, ...types.map((t) => `type ${t}`)].join(', ')} } from '${spec.controller.from}'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
${Object.keys(primsOf(spec.template)).map((m) => `import '@ui-sdk/web/${m}'\n`).join('')}${usesOf(spec.template).map((c) => `import { define${c.name} } from './${c.slug}'`).join('\n')}

export class ${N}Element extends HTMLElement {
${spec.slots.filter((s) => s.arg).map((s) => `  render${cap(s.name)}?: (${s.arg.name}: ${s.arg.type}) => Node | string`).join('\n')}
  #given?: Node[]
  #controller = ${spec.controller.create}({
    ${spec.props.map((p) => `${p.name}: ${blank(p)},`).join('\n    ')}
    ${spec.events.map((e) => `${e.option}: (detail) => this.dispatchEvent(new CustomEvent('${lower(e.name)}', { detail })),`).join('\n    ')}
  })
  #unsubscribe?: () => void
${spec.rootClass ? `  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }
` : ''}${spec.role === 'root' ? '\n  /** Shared with the parts inside. */\n  get controller() { return this.#controller }\n' : ''}${spec.props.map((p) => `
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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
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
    this.#unsubscribe = controller.subscribe(update)${spec.rootClass ? '\n    this.#update = update' : ''}
${spec.role === 'root' ? `    // Once the parts inside have connected and drawn themselves.
    ${mark(spec.mount, spec)}${contain(spec.mount, spec, 4)}
    queueMicrotask(() => controller.mount(${spec.mount}${spec.controller.flush ? ', () => {}' : ''}))` : `    ${mark(spec.mount, spec)}${contain(spec.mount, spec, 4)}
    controller.mount(${spec.mount}${spec.controller.flush ? ', () => {}' : ''})`}
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined${spec.rootClass ? '\n    this.#update = undefined' : ''}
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
const FRAMEWORK_MODULES = ['react', 'vue', 'svelte', 'solid-js', 'solid-js/web', '@angular/core', '@uispace/web/render']
// Whether generated code reads a name: not in a comment, not as a property (`controller.toggle()`),
// not inside a string ("theme-toggle", 'toggle'). Solid's components (Show, For) only count as tags.
const codeOnly = (code) => code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1')
const readsName = (code, id, tag = false, strings = false) => {
  // Plain .ts (Web Components) keeps no code in quotes, so its strings can go too.
  const c = strings ? codeOnly(code).replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g, "''") : codeOnly(code)
  return tag ? new RegExp(`<${id}[\\s>/]`).test(c) : new RegExp(`(?<![\\w$.'"#-])${id.replace(/\$/g, '\\$')}(?![\\w$'"-])`).test(c)
}

const pruneImports = (code) => code.replace(/^(\s*)import (type )?\{([^}]*)\} from '([^']+)'\n/gm, (line, pad, typeOnly, names, from) => {
  const rest = code.replace(line, '')
  const framework = FRAMEWORK_MODULES.includes(from)
  // From a framework, any name; from elsewhere, only type imports (a value import may matter).
  // An `import type { … }` is all types, so an unused one goes too (strict projects build with
  // noUnusedLocals: Solid's JSX type, imported for slots, when there are none).
  const kept = names.split(',').map((n) => n.trim()).filter(Boolean).filter((n) => {
    if (!framework && !typeOnly && !/^type\s/.test(n)) return true
    const id = n.replace(/^type\s+/, '').split(/\s+as\s+/).pop()
    return readsName(rest, id, from === 'solid-js' && /^[A-Z]/.test(id), from === '@uispace/web/render')
  })
  return kept.length ? `${pad}import ${typeOnly ?? ''}{ ${kept.join(', ')} } from '${from}'\n` : ''
})

// A component that never reads its state needs no subscription to it.
const pruneState = (code) => {
  const line = code.match(/^[ \t]*const state = useSyncExternalStore\([^\n]*\n/m)?.[0]
  return line && !/\bstate(\?\.|\.|\[|\s*[,}])/.test(code.replace(line, '')) ? code.replace(line, '') : code
}

// Svelte 5: a variable named `state` makes `$state` read as that store's value in type
// checkers (svelte-check), so the Svelte files call their snapshot `view`.
const renameSvelteState = (code) => code.replace(/(?<![\w$.'"-])state(?=\s*(?:\.|\?\.|\[|=|\)))/g, 'view')

// Web Components: what the template didn't need. A slot's fallback with no cleanup to call is
// drawn without keeping it (`if (!render) (() => {…})()`), and the light DOM a component never
// projects isn't captured: strict projects build with noUnusedLocals.
const pruneWeb = (code) => {
  let out = code.replace(/const (n\d+fallback) = (n\d+render) \? undefined : \(/g, (line, name, render) => (new RegExp(`\\b${name}\\b`).test(code.replace(line, '')) ? line : `if (!${render}) (`))
  const given = /^[ \t]*const given = \(this\.#given \?\?= \[\.\.\.this\.childNodes\]\)\n/m
  const line = out.match(given)?.[0]
  if (line && !readsName(out.replace(line, ''), 'given')) out = out.replace(line, '').replace(/^[ \t]*#given\?: Node\[\]\n/m, '')
  // A web component whose template reads no state keeps no snapshot of it.
  const snap = /^[ \t]*(?:let )?state = controller\.getState\(\)\n/gm
  if (/^[ \t]*let state = controller\.getState\(\)$/m.test(out) && !readsName(out.replace(snap, ''), 'state')) out = out.replace(snap, '')
  // Solid: a component that never reads its state signal only keeps the setter.
  if (/const \[state, setState\] = createSignal\(/.test(out) && !readsName(out.replace(/const \[state, setState\]/, ''), 'state')) out = out.replace('const [state, setState] = createSignal(', 'const [, setState] = createSignal(')
  // A handler that ignores its event takes none (noUnusedParameters).
  out = out.replace(/\(\$event\) => (?![^\n]*\$event)/g, '() => ')
  out = out.replace(/\(ev: Event\) => \{ const \$event = \(ev as CustomEvent\)\.detail; (?![^\n]*\$event)/g, '() => { ')
  return out
}

// Angular: a component lists NgTemplateOutlet only when its template projects a template with it
// (otherwise the compiler warns NG8113 on every build).
const pruneAngular = (code) => {
  if (!/imports: \[[^\]]*\bNgTemplateOutlet\b/.test(code) || /ngTemplateOutlet/.test(code)) return code
  return code
    .replace(/(imports: \[)NgTemplateOutlet(?:, )?/, '$1')
    .replace(/^[ \t]*imports: \[\],\n/m, '')
    .replace(/^import \{ NgTemplateOutlet \} from '@angular\/common'\n/m, '')
    .replace(/^import \{ NgTemplateOutlet, /m, 'import { ')
}

const tidy = (code) => pruneImports(pruneState(pruneWeb(pruneAngular(code))))
  .replace(/^[ \t]+$/gm, '')
  .replace(/\n\n+(?=[ \t]*[}\]])/g, '\n')
  .replace(/\n{3,}/g, '\n\n')

// Like any element, a component takes the caller's class (className in React) on its root,
// added to its own. Vue does this by itself (attribute fallthrough); Angular and Web
// Components put it on a host that lays out as `display: contents`, so they pass it on.
// `data-us` says that a part is uispace's: on every root, and on the popups a component opens
// elsewhere in the page. The scoped theme (scripts/scope-theme.mjs) applies only inside them.
const PORTALS = new Set(['PopoverContent', 'MenuContent'])
function marked(spec) {
  const walk = (n) => {
    if (Array.isArray(n)) return n.map(walk)
    if (!n || typeof n !== 'object') return n
    const next = Object.fromEntries(Object.entries(n).map(([k, v]) => [k, k === 'props' || k === 'component' ? v : walk(v)]))
    return n.t === 'prim' && PORTALS.has(n.name) ? { ...next, props: { ...n.props, 'data-us': '' } } : next
  }
  const template = walk(spec.template)
  if (spec.role === 'part') return { ...spec, template }
  return { ...spec, template: template?.t === 'el' ? { ...template, props: { ...template.props, 'data-us': '' } } : template }
}
const HOST_CLASS = { react: 'props.className', svelte: 'className', solid: 'props.class', angular: 'props.hostClass', web: '(this.className || undefined)' }
function classed(plain, fw) {
  const spec = marked(plain)
  const e = HOST_CLASS[fw]
  if (!e || spec.role === 'part' || spec.template?.t !== 'el') return spec
  const props = { ...spec.template.props }
  const fixed = props.class, bound = props[':class']
  delete props.class
  props[':class'] = bound ? `(${e} ? (${bound}) + ' ' + ${e} : (${bound}))` : fixed ? `(${e} ? '${fixed} ' + ${e} : '${fixed}')` : e
  return { ...spec, rootClass: true, template: { ...spec.template, props } }
}

const EMITTERS = { react: [react, 'tsx'], vue: [vue, 'vue'], svelte: [svelte, 'svelte'], solid: [solid, 'tsx'], angular: [angular, 'ts'], web: [web, 'ts'] }
// Open components live in registry/<slug>/ and generate to registry/generated/; Pro ones
// live in registry/pro/<slug>/ and generate to registry/pro/generated/, so the whole Pro
// folder can move to the private Pro repo in one piece.
let total = 0
// The files each primitive's parts come in, per framework (the registry ships them together).
const partsIndex = {}
for (const [base, target] of [[registry, out], [join(registry, 'pro'), join(registry, 'pro', 'generated')]]) {
  if (!existsSync(base)) continue
  const slugs = readdirSync(base, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(base, d.name, `${d.name}.spec.mjs`))).map((d) => d.name)
  for (const slug of slugs) {
    const spec = withMarks((await import(pathToFileURL(join(base, slug, `${slug}.spec.mjs`)).href)).default)
    spec.source = relative(root, join(base, slug, `${slug}.spec.mjs`))
    for (const [fw, [emit, ext]] of Object.entries(EMITTERS)) {
      mkdirSync(join(target, fw), { recursive: true })
      writeFileSync(join(target, fw, `${slug}.${ext}`), tidy(fw === 'svelte' ? renameSvelteState(emit(classed(spec, fw))) : emit(classed(spec, fw))))
    }
    if (spec.parts) {
      const specs = partSpecs(spec)
      for (const [fw, [emit, ext]] of Object.entries(EMITTERS)) {
        const files = []
        const put = (name, code) => {
          writeFileSync(join(target, fw, name), code)
          files.push(name)
        }
        const context = contextFile(fw, spec)
        if (context) put(`${slug}-context.ts`, context)
        for (const s of specs) put(`${s.slug}.${ext}`, tidy(fw === 'svelte' ? renameSvelteState(emit(classed(s, fw))) : emit(classed(s, fw))))
        put(`${slug}-parts.ts`, indexFile(fw, spec, specs))
        ;(partsIndex[slug] ??= {})[fw] = files
      }
    }
    total++
  }
}
writeFileSync(join(out, 'parts.json'), JSON.stringify(partsIndex, null, 2) + '\n')
console.log(`generated ${total} component(s) × ${Object.keys(EMITTERS).length} frameworks`)

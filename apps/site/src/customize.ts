// The props panel on a component page: a control for every prop of an open component without
// slots (lists and objects get row editors), the preview re-rendered live as they change, a log
// of the events it fires, and code that always matches what you see. The theme is site-wide:
// see theme-panel.ts.
import type { Framework } from '../../playground/src/components/mount'
import { knobs } from '../../playground/src/animated/knobs'
import type { Live } from './live'
import { icon } from './icons'
import { fitDesktop } from './fit'

export interface PropDoc { name: string; type: string; required: boolean; default: string; desc: string }
export interface CustomizeOptions {
  root: HTMLElement
  slug: string
  name: string
  props: PropDoc[]
  events: string[]
  live: boolean
  stage: HTMLElement
  fw: () => Framework
  /** Put the demo back (when the panel closes or props are reset). */
  remountDemo: () => void
  /** Register a cleanup with the page. */
  keep: (stop: () => void) => void
  onChange: () => void
  toast: (text: string) => void
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

type Kind = 'string' | 'number' | 'boolean' | 'union' | 'numstr' | 'json' | 'skip'
function kindOf(type: string): Kind {
  const t = type.trim()
  if (t === 'string') return 'string'
  if (t === 'number') return 'number'
  if (t === 'boolean') return 'boolean'
  if (/=>/.test(t)) return 'skip'
  if (/^('[^']*'\s*\|\s*)+'[^']*'$/.test(t)) return 'union'
  if (t === 'number | string' || t === 'string | number') return 'numstr'
  return 'json'
}

// ---------------------------------------------------------------- code for the current props

const ident = (k: string) => /^[A-Za-z_$][\w$]*$/.test(k)
function literal(v: unknown, depth = 0): string {
  const pad = '  '.repeat(depth + 1)
  const end = '  '.repeat(depth)
  if (typeof v === 'string') return `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`
  if (typeof v === 'number' || typeof v === 'boolean' || v === null) return String(v)
  if (v === undefined) return 'undefined'
  if (Array.isArray(v)) {
    const items = v.map((x) => literal(x, depth + 1))
    const one = `[${items.join(', ')}]`
    return one.length < 70 && !one.includes('\n') ? one : `[\n${items.map((i) => pad + i).join(',\n')},\n${end}]`
  }
  if (typeof v === 'object') {
    const items = Object.entries(v as object).filter(([, x]) => x !== undefined).map(([k, x]) => `${ident(k) ? k : `'${k}'`}: ${literal(x, depth + 1)}`)
    const one = `{ ${items.join(', ')} }`
    return one.length < 70 && !one.includes('\n') ? one : `{\n${items.map((i) => pad + i).join(',\n')},\n${end}}`
  }
  return 'undefined'
}

export function codeFor(fw: Framework, slug: string, N: string, props: Record<string, unknown>, events: string[]) {
  const path = `./components/uispace/${slug}`
  const entries = Object.entries(props).filter(([, v]) => v !== undefined && v !== '')
  const big = entries.filter(([, v]) => typeof v === 'object' && v !== null)
  const consts = big.map(([k, v]) => `const ${k} = ${literal(v)}`).join('\n')
  const ev = events[0]
  const lines = (attrs: string[], open: string, close: string, indent = '') =>
    attrs.join(' ').length + open.length < 80 ? `${indent}${open} ${attrs.join(' ')} ${close}`.replace(/  +/g, ' ') : `${indent}${open}\n${attrs.map((a) => `${indent}  ${a}`).join('\n')}\n${indent}${close}`
  switch (fw) {
    case 'react':
    case 'solid': {
      const attrs = [...entries.map(([k, v]) => (typeof v === 'string' ? `${k}=${JSON.stringify(v)}` : typeof v === 'object' ? `${k}={${k}}` : `${k}={${v}}`)), ...(ev ? [`on${cap(ev)}={(e) => console.log(e)}`] : [])]
      return `import { ${N} } from '${path}'\n${consts ? `\n${consts}\n` : ''}\nexport function Example() {\n  return (\n${lines(attrs, `<${N}`, '/>', '    ')}\n  )\n}`
    }
    case 'vue': {
      const attrs = [...entries.map(([k, v]) => (typeof v === 'string' ? `${kebab(k)}="${esc(v)}"` : `:${kebab(k)}="${typeof v === 'object' ? k : v}"`)), ...(ev ? [`@${kebab(ev)}="(e) => console.log(e)"`] : [])]
      return `<script setup lang="ts">\nimport ${N} from '${path}.vue'\n${consts ? `\n${consts}\n` : ''}</script>\n\n<template>\n${lines(attrs, `<${N}`, '/>', '  ')}\n</template>`
    }
    case 'svelte': {
      const attrs = [...entries.map(([k, v]) => (typeof v === 'string' ? `${k}=${JSON.stringify(v)}` : typeof v === 'object' ? `{${k}}` : `${k}={${v}}`)), ...(ev ? [`on${ev.toLowerCase()}={(e) => console.log(e)}`] : [])]
      return `<script lang="ts">\n  import ${N} from '${path}.svelte'\n${consts ? `\n${consts.replace(/^/gm, '  ')}\n` : ''}</script>\n\n${lines(attrs, `<${N}`, '/>')}`
    }
    case 'angular': {
      const attrs = [...entries.map(([k, v]) => (typeof v === 'string' ? `${k}="${esc(v)}"` : `[${k}]="${typeof v === 'object' ? k : v}"`)), ...(ev ? [`(${ev})="log($event)"`] : [])]
      const fields = big.map(([k, v]) => `  protected readonly ${k} = ${literal(v, 1)}`).join('\n')
      return `import { Component } from '@angular/core'\nimport { ${N} } from '${path}'\n\n@Component({\n  selector: 'app-example',\n  imports: [${N}],\n  template: \`\n${lines(attrs, `<us-${slug}`, `></us-${slug}>`, '    ')}\n  \`,\n})\nexport class Example {\n${fields}${fields ? '\n' : ''}${ev ? '  protected log = (e: unknown) => console.log(e)\n' : ''}}`
    }
    case 'web':
      return `import { define${N} } from '${path}'\n\ndefine${N}()\nconst el = document.createElement('us-${slug}')\n${entries.map(([k, v]) => `el.${k} = ${literal(v)}`).join('\n')}\n${ev ? `el.addEventListener('${ev.toLowerCase()}', (e) => console.log(e.detail))\n` : ''}document.body.append(el)`
  }
}

// ---------------------------------------------------------------- structured editors

type Path = (string | number)[]
const isPlain = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const pathAttr = (p: Path) => esc(JSON.stringify(p))
function getAt(v: unknown, p: Path): unknown {
  return p.reduce<unknown>((o, k) => (o == null ? undefined : (o as any)[k]), v)
}
function setAt(v: unknown, p: Path, next: unknown): unknown {
  if (!p.length) return next
  const [k, ...rest] = p
  const copy: any = Array.isArray(v) ? [...v] : { ...(v as object) }
  copy[k] = setAt(copy[k], rest, next)
  return copy
}
function removeAt(v: unknown[], i: number) {
  return v.filter((_, j) => j !== i)
}
const titleOf = (o: unknown, i: number) => {
  if (!isPlain(o)) return `Item ${i + 1}`
  const key = ['label', 'title', 'name', 'question', 'text', 'id'].find((k) => typeof o[k] === 'string' && o[k])
  return key ? String(o[key]) : `Item ${i + 1}`
}

/** A form for a value: lists get rows you can add to and remove, objects get a field per key. */
function editor(prop: string, value: unknown, path: Path, depth = 0): string {
  const at = pathAttr(path)
  if (typeof value === 'string') return value.length > 48 ? `<textarea rows="3" data-prop="${prop}" data-path="${at}" data-kind="string">${esc(value)}</textarea>` : `<input type="text" data-prop="${prop}" data-path="${at}" data-kind="string" value="${esc(value)}">`
  if (typeof value === 'number') return `<input type="number" step="any" data-prop="${prop}" data-path="${at}" data-kind="number" value="${value}">`
  if (typeof value === 'boolean') return `<button type="button" role="switch" class="cz-switch" data-prop="${prop}" data-path="${at}" data-kind="boolean" aria-checked="${value}"><span></span></button>`
  if (Array.isArray(value) && value.every((x) => typeof x === 'number')) return `<input type="text" data-prop="${prop}" data-path="${at}" data-kind="numbers" value="${value.join(', ')}" spellcheck="false"><p class="cz-hint">Numbers, separated by commas.</p>`
  if (Array.isArray(value) && depth < 2 && value.every((x) => typeof x === 'string')) {
    return `<ol class="cz-list">${value.map((x, i) => `<li><input type="text" data-prop="${prop}" data-path="${pathAttr([...path, i])}" data-kind="string" value="${esc(x)}" aria-label="${esc(prop)} ${i + 1}"><button type="button" class="cz-icon" data-remove="${prop}" data-path="${pathAttr([...path, i])}" aria-label="Remove">${icon('close')}</button></li>`).join('')}</ol><button type="button" class="cz-add" data-add="${prop}" data-path="${at}">${icon('plus')}Add</button>`
  }
  if (Array.isArray(value) && depth < 2 && value.every(isPlain)) {
    return `<ol class="cz-items">${value.map((x, i) => `<li><details class="cz-item"${value.length <= 1 ? ' open' : ''}><summary><span>${esc(titleOf(x, i))}</span><button type="button" class="cz-icon" data-dup="${prop}" data-path="${pathAttr([...path, i])}" aria-label="Duplicate">${icon('copy')}</button><button type="button" class="cz-icon" data-remove="${prop}" data-path="${pathAttr([...path, i])}" aria-label="Remove">${icon('close')}</button></summary><div class="cz-sub">${editor(prop, x, [...path, i], depth + 1)}</div></details></li>`).join('')}</ol><button type="button" class="cz-add" data-add="${prop}" data-path="${at}">${icon('plus')}Add item</button>`
  }
  if (isPlain(value) && depth < 3) {
    return Object.entries(value).map(([k, x]) => `<label class="cz-subfield"><span>${esc(k)}</span>${editor(prop, x, [...path, k], depth + 1)}</label>`).join('')
  }
  return `<textarea rows="5" spellcheck="false" data-prop="${prop}" data-path="${at}" data-kind="json">${esc(JSON.stringify(value, null, 2) ?? '')}</textarea><p class="cz-error" data-error="${esc(JSON.stringify(path))}" hidden>Not valid JSON yet.</p>`
}

// ---------------------------------------------------------------- the panel

export function setupCustomize(o: CustomizeOptions) {
  const button = o.root.querySelector<HTMLButtonElement>('[data-customize]')
  const panel = o.root.querySelector<HTMLElement>('[data-customize-panel]')
  if (!button || !panel) return { active: () => false, code: () => '', refresh: () => undefined, isOpen: () => false }
  const start = () => (o.live ? structuredClone(knobs[o.slug]?.() ?? {}) : {})
  let values: Record<string, unknown> = start()
  let live: Live | undefined
  let token = 0
  let open = false
  let touched = false
  const log: string[] = []

  const controls = o.live ? o.props.map((p) => ({ p, kind: kindOf(p.type) })).filter((c) => c.kind !== 'skip') : []

  const mount = async () => {
    const my = ++token
    live?.destroy()
    live = undefined
    o.stage.replaceChildren()
    const frame = document.createElement('div')
    frame.className = 'frame'
    frame.dataset.usPlain = ''
    o.stage.append(frame)
    const fw = o.fw()
    // The live adapters (and every component's loader) arrive when the panel first needs them.
    const { canLive, mountLive } = await import('./live')
    if (my !== token) return
    if (!canLive(fw, o.slug)) return o.remountDemo()
    try {
      const l = await mountLive(fw, frame, o.slug, o.name, structuredClone(values), o.events, (event, detail) => {
        log.unshift(`${event}${detail && typeof detail === 'object' ? ` ${JSON.stringify(detail).slice(0, 80)}` : ''}`)
        log.length = Math.min(log.length, 5)
        renderLog()
      })
      if (my !== token) return l.destroy()
      live = l
      o.keep(() => {
        if (live === l) {
          l.destroy()
          live = undefined
        }
      })
      if (o.root.dataset.kind === 'block' || o.root.dataset.kind === 'template') {
        o.keep(fitDesktop(o.stage, frame))
      }
    } catch (error) {
      console.error(error)
      o.remountDemo()
    }
  }

  const set = (name: string, v: unknown) => {
    if (v === undefined || v === '') delete values[name]
    else values[name] = v
    touched = true
    if (live) live.update(structuredClone(values))
    else void mount()
    o.onChange()
  }
  const setPath = (name: string, path: Path, v: unknown) => set(name, path.length ? setAt(values[name], path, v) : v)

  // A field for one prop: a typed control, or an editor for its list or object.
  const field = (c: { p: PropDoc; kind: Kind }) => {
    const { p, kind } = c
    const v = values[p.name]
    const id = `cz-${p.name}`
    const label = `<label for="${id}"><code>${p.name}</code>${p.required ? '' : '<small>optional</small>'}</label>`
    const hint = p.desc ? `<p class="cz-hint">${esc(p.desc.replace(/`/g, ''))}</p>` : ''
    const path = '[]'
    switch (kind) {
      case 'boolean':
        return `<div class="cz-field cz-row">${label}<button type="button" role="switch" id="${id}" data-prop="${p.name}" data-path="${path}" data-kind="boolean" aria-checked="${v === true}" class="cz-switch"><span></span></button>${hint}</div>`
      case 'number':
        return `<div class="cz-field">${label}<input id="${id}" type="number" step="any" data-prop="${p.name}" data-path="${path}" data-kind="number" value="${typeof v === 'number' ? v : ''}" placeholder="${esc(p.default.replace(/'/g, ''))}">${hint}</div>`
      case 'union': {
        const options = p.type.split('|').map((x) => x.trim().replace(/^'|'$/g, ''))
        return `<div class="cz-field">${label}<div class="cz-seg" role="group" aria-label="${p.name}">${p.required ? '' : `<button type="button" data-union="${p.name}" data-value="" aria-pressed="${v === undefined}">default</button>`}${options.map((x) => `<button type="button" data-union="${p.name}" data-value="${esc(x)}" aria-pressed="${x === v}">${esc(x)}</button>`).join('')}</div>${hint}</div>`
      }
      case 'json': {
        if (v === undefined) return `<div class="cz-field">${label}<p class="cz-hint">Not set. ${esc(p.desc.replace(/`/g, ''))}</p></div>`
        const count = Array.isArray(v) ? `<small class="cz-count">${v.length}</small>` : ''
        return `<div class="cz-field cz-structured" data-field="${p.name}"><div class="cz-label-row">${label}${count}<button type="button" class="cz-raw" data-raw="${p.name}" aria-pressed="false">JSON</button></div>${hint}<div class="cz-editor" data-editor="${p.name}">${editor(p.name, v, [])}</div></div>`
      }
      default: {
        const text = v === undefined ? '' : String(v)
        return `<div class="cz-field">${label}${text.length > 48 ? `<textarea id="${id}" data-prop="${p.name}" data-path="${path}" data-kind="${kind}" rows="3">${esc(text)}</textarea>` : `<input id="${id}" type="text" data-prop="${p.name}" data-path="${path}" data-kind="${kind}" value="${esc(text)}" placeholder="${esc(p.default.replace(/^'|'$/g, ''))}">`}${hint}</div>`
      }
    }
  }
  const refreshField = (name: string) => {
    const box = panel.querySelector<HTMLElement>(`[data-editor="${name}"]`)
    if (box) box.innerHTML = editor(name, values[name], [])
    const count = panel.querySelector(`[data-field="${name}"] .cz-count`)
    if (count && Array.isArray(values[name])) count.textContent = String((values[name] as unknown[]).length)
  }

  const renderLog = () => {
    const box = panel.querySelector('[data-cz-log]')
    if (box) box.innerHTML = log.length ? log.map((l) => `<li><code>${esc(l)}</code></li>`).join('') : '<li class="cz-empty">Use the component and its events show here.</li>'
  }

  const render = () => {
    panel.innerHTML = `
      <header class="cz-head"><strong>${icon('props')}Props</strong>${o.live ? `<button type="button" class="cz-reset" data-cz-reset>${icon('reset')}Reset</button>` : ''}</header>
      ${controls.length ? `<p class="cz-lede">Change any prop and the preview updates. The code view shows the code for what you see.</p><section class="cz-section">${controls.map(field).join('')}</section>` : `<section class="cz-section"><p class="cz-hint">${o.live ? 'This component takes no props.' : 'This component wraps content of yours, so its props are set in code: see Usage and the API reference below.'}</p></section>`}
      ${o.events.length && o.live ? `<section class="cz-section"><h3>${icon('events')}Events</h3><ul class="cz-log" data-cz-log aria-live="polite"></ul></section>` : ''}
      ${o.live ? `<footer class="cz-foot"><button type="button" data-slot="button" data-variant="solid" data-copy-live>${icon('copy')}Copy this code</button></footer>` : ''}`
    renderLog()
  }

  const parsePath = (el: HTMLElement): Path => {
    try { return JSON.parse(el.dataset.path ?? '[]') } catch { return [] }
  }

  panel.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement
    const name = t.dataset.prop
    if (!name) return
    const path = parsePath(t)
    const kind = t.dataset.kind as Kind | 'numbers'
    if (kind === 'number') return setPath(name, path, t.value === '' ? undefined : Number(t.value))
    if (kind === 'numstr') return setPath(name, path, t.value !== '' && !Number.isNaN(Number(t.value)) ? Number(t.value) : t.value)
    if (kind === 'numbers') return setPath(name, path, t.value.split(/[\s,]+/).filter(Boolean).map(Number).filter((n) => !Number.isNaN(n)))
    if (kind === 'json') {
      const err = t.parentElement?.querySelector<HTMLElement>('.cz-error')
      try {
        const v = t.value.trim() === '' ? undefined : JSON.parse(t.value)
        if (err) err.hidden = true
        return setPath(name, path, v)
      } catch {
        if (err) err.hidden = false
        return
      }
    }
    setPath(name, path, t.value)
    // Keep a list item's title in step with what you type.
    const summary = t.closest('details.cz-item')?.querySelector('summary > span')
    if (summary && path.length >= 2) summary.textContent = titleOf(getAt(values[name], path.slice(0, -1)), Number(path.at(-2)))
  })
  panel.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest('button')
    if (!b) return
    if (b.dataset.kind === 'boolean') {
      const on = b.getAttribute('aria-checked') !== 'true'
      b.setAttribute('aria-checked', String(on))
      return setPath(b.dataset.prop!, parsePath(b), on)
    }
    if (b.dataset.union !== undefined) {
      for (const x of panel.querySelectorAll(`[data-union="${b.dataset.union}"]`)) x.setAttribute('aria-pressed', String(x === b))
      return set(b.dataset.union, b.dataset.value || undefined)
    }
    const listOp = b.dataset.add ?? b.dataset.remove ?? b.dataset.dup
    if (listOp) {
      e.preventDefault()
      const path = parsePath(b)
      if (b.dataset.add) {
        const list = (getAt(values[listOp], path) as unknown[]) ?? []
        const last = list.at(-1)
        const fresh = typeof last === 'string' ? 'New item' : isPlain(last) ? { ...structuredClone(last), ...('id' in last ? { id: `${String(last.id)}-${Date.now().toString(36).slice(-4)}` } : {}) } : last
        setPath(listOp, path, [...list, fresh])
      } else {
        const listPath = path.slice(0, -1)
        const i = Number(path.at(-1))
        const list = getAt(values[listOp], listPath) as unknown[]
        if (b.dataset.remove) setPath(listOp, listPath, removeAt(list, i))
        else {
          const item = structuredClone(list[i]) as Record<string, unknown>
          if (isPlain(item) && 'id' in item) item.id = `${String(item.id)}-${Date.now().toString(36).slice(-4)}`
          setPath(listOp, listPath, [...list.slice(0, i + 1), item, ...list.slice(i + 1)])
        }
      }
      return refreshField(listOp)
    }
    if (b.dataset.raw) {
      const name = b.dataset.raw
      const box = panel.querySelector<HTMLElement>(`[data-editor="${name}"]`)!
      const raw = b.getAttribute('aria-pressed') !== 'true'
      b.setAttribute('aria-pressed', String(raw))
      box.innerHTML = raw ? `<textarea rows="10" spellcheck="false" data-prop="${name}" data-path="[]" data-kind="json">${esc(JSON.stringify(values[name], null, 2))}</textarea><p class="cz-error" hidden>Not valid JSON yet.</p>` : editor(name, values[name], [])
      return
    }
    if (b.hasAttribute('data-cz-reset')) {
      values = start()
      touched = false
      render()
      if (o.live) await mount()
      o.onChange()
      return
    }
    if (b.hasAttribute('data-copy-live')) {
      try {
        await navigator.clipboard.writeText(codeFor(o.fw(), o.slug, o.name, values, o.events))
        o.toast('Copied code with these props')
      } catch {
        o.toast('Copy failed')
      }
    }
  })

  const toggle = async (next: boolean) => {
    open = next
    button.setAttribute('aria-pressed', String(open))
    panel.hidden = !open
    o.root.querySelector('.stage')?.toggleAttribute('data-customizing', open)
    if (open) {
      render()
      if (o.live) await mount()
    } else {
      token++
      live?.destroy()
      live = undefined
      o.remountDemo()
    }
    o.onChange()
  }
  button.addEventListener('click', () => void toggle(!open))

  return {
    /** Whether the code view should show the customized code. */
    active: () => open && o.live && touched,
    code: () => codeFor(o.fw(), o.slug, o.name, values, o.events),
    /** The framework changed while open: mount the live component in the new one. */
    refresh: () => (open && o.live ? mount() : undefined),
    isOpen: () => open,
  }
}

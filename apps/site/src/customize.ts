// The Customize panel on a component page: controls for the component's props (open
// components without slots), the theme (accent, radius, light or dark) for every preview, a
// log of the events it fires, and code that always matches what you see.
import type { Framework } from '../../playground/src/components/mount'
import { knobs } from '../../playground/src/animated/knobs'
import { mountLive, canLive, type Live } from './live'
import { icon } from './icons'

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
  const path = `./components/uiverse/${slug}`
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
      return `import { Component } from '@angular/core'\nimport { ${N} } from '${path}'\n\n@Component({\n  selector: 'app-example',\n  imports: [${N}],\n  template: \`\n${lines(attrs, `<uv-${slug}`, `></uv-${slug}>`, '    ')}\n  \`,\n})\nexport class Example {\n${fields}${fields ? '\n' : ''}${ev ? '  protected log = (e: unknown) => console.log(e)\n' : ''}}`
    }
    case 'web':
      return `import { define${N} } from '${path}'\n\ndefine${N}()\nconst el = document.createElement('uv-${slug}')\n${entries.map(([k, v]) => `el.${k} = ${literal(v)}`).join('\n')}\n${ev ? `el.addEventListener('${ev.toLowerCase()}', (e) => console.log(e.detail))\n` : ''}document.body.append(el)`
  }
}

// ---------------------------------------------------------------- theme

const SWATCHES: [string, number | null][] = [['Default', null], ['Indigo', 277], ['Blue', 245], ['Teal', 190], ['Green', 150], ['Amber', 70], ['Rose', 15], ['Violet', 305]]
interface Theme { hue: number | null; radius: number | null; mode: 'auto' | 'light' | 'dark' }
const theme: Theme = { hue: null, radius: null, mode: 'auto' }

function themeStyle(t: Theme) {
  const out: Record<string, string> = {}
  if (t.hue !== null) {
    out['--ui-primary'] = `light-dark(oklch(0.52 0.19 ${t.hue}), oklch(0.8 0.14 ${t.hue}))`
    out['--ui-ring'] = out['--ui-primary']
  }
  if (t.radius !== null) out['--ui-radius'] = `${t.radius}px`
  return out
}
export function themeCss() {
  const vars = Object.entries(themeStyle(theme))
  return vars.length ? `:root {\n${vars.map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}` : ''
}
function applyTheme(stage: HTMLElement) {
  for (const k of ['--ui-primary', '--ui-ring', '--ui-radius']) stage.style.removeProperty(k)
  for (const [k, v] of Object.entries(themeStyle(theme))) stage.style.setProperty(k, v)
  if (theme.mode === 'auto') delete stage.dataset.uvScheme
  else stage.dataset.uvScheme = theme.mode
}

// ---------------------------------------------------------------- the panel

export function setupCustomize(o: CustomizeOptions) {
  const button = o.root.querySelector<HTMLButtonElement>('[data-customize]')
  const panel = o.root.querySelector<HTMLElement>('[data-customize-panel]')
  if (!button || !panel) return { active: () => false, code: () => '' }
  const start = () => (o.live ? knobs[o.slug]?.() ?? {} : {})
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
    frame.dataset.uvPlain = ''
    o.stage.append(frame)
    const fw = o.fw()
    if (!canLive(fw, o.slug)) return o.remountDemo()
    try {
      const l = await mountLive(fw, frame, o.slug, o.name, { ...values }, o.events, (event, detail) => {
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
        const fit = () => frame.style.setProperty('--fit', String(Math.min(1, o.stage.clientWidth / 1280)))
        fit()
        const ro = new ResizeObserver(fit)
        ro.observe(o.stage)
        o.keep(() => ro.disconnect())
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
    if (live) live.update({ ...values })
    else void mount()
    o.onChange()
  }

  const field = (c: { p: PropDoc; kind: Kind }) => {
    const { p, kind } = c
    const v = values[p.name]
    const id = `cz-${p.name}`
    const label = `<label for="${id}"><code>${p.name}</code>${p.required ? '' : '<small>optional</small>'}</label>`
    const hint = p.desc ? `<p class="cz-hint">${esc(p.desc.replace(/`/g, ''))}</p>` : ''
    switch (kind) {
      case 'boolean':
        return `<div class="cz-field cz-row">${label}<button type="button" role="switch" id="${id}" data-prop="${p.name}" data-kind="boolean" aria-checked="${v === true}" class="cz-switch"><span></span></button>${hint}</div>`
      case 'number':
        return `<div class="cz-field">${label}<input id="${id}" type="number" data-prop="${p.name}" data-kind="number" value="${typeof v === 'number' ? v : ''}" placeholder="${esc(p.default.replace(/'/g, ''))}">${hint}</div>`
      case 'union': {
        const options = p.type.split('|').map((s) => s.trim().replace(/^'|'$/g, ''))
        return `<div class="cz-field">${label}<select id="${id}" data-prop="${p.name}" data-kind="union">${p.required ? '' : '<option value="">(default)</option>'}${options.map((x) => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>${hint}</div>`
      }
      case 'json':
        return `<div class="cz-field">${label}<details class="cz-json"><summary>${Array.isArray(v) ? `${v.length} items` : v === undefined ? 'Not set' : 'Edit value'}</summary><textarea id="${id}" data-prop="${p.name}" data-kind="json" rows="8" spellcheck="false">${v === undefined ? '' : esc(JSON.stringify(v, null, 2))}</textarea><p class="cz-error" data-error="${p.name}" hidden>Not valid JSON yet.</p></details>${hint}</div>`
      default: {
        const text = v === undefined ? '' : String(v)
        return `<div class="cz-field">${label}${text.length > 48 ? `<textarea id="${id}" data-prop="${p.name}" data-kind="${kind}" rows="3">${esc(text)}</textarea>` : `<input id="${id}" type="text" data-prop="${p.name}" data-kind="${kind}" value="${esc(text)}" placeholder="${esc(p.default.replace(/^'|'$/g, ''))}">`}${hint}</div>`
      }
    }
  }

  const renderLog = () => {
    const box = panel.querySelector('[data-cz-log]')
    if (box) box.innerHTML = log.length ? log.map((l) => `<li><code>${esc(l)}</code></li>`).join('') : '<li class="cz-empty">Use the component and its events show here.</li>'
  }

  const render = () => {
    panel.innerHTML = `
      <header class="cz-head"><strong>${icon('props')}Customize</strong><button type="button" class="cz-reset" data-cz-reset>${icon('reset')}Reset</button></header>
      ${controls.length ? `<section class="cz-section"><h3>Props</h3>${controls.map(field).join('')}</section>` : `<section class="cz-section"><h3>Props</h3><p class="cz-hint">${o.live ? 'This component takes no props to tweak here.' : 'This one takes content inside it, so edit its props in code. The theme below still applies.'}</p></section>`}
      <section class="cz-section"><h3>Theme</h3>
        <div class="cz-field"><span class="cz-label">Accent</span><div class="cz-swatches" role="group" aria-label="Accent colour">${SWATCHES.map(([n, h]) => `<button type="button" data-hue="${h ?? ''}" aria-label="${n}" title="${n}" aria-pressed="${theme.hue === h}" style="--h:${h ?? 'none'}"></button>`).join('')}</div>
          <input type="range" min="0" max="360" step="1" value="${theme.hue ?? 277}" data-hue-range aria-label="Accent hue"></div>
        <div class="cz-field"><label for="cz-radius" class="cz-label">Radius <output data-radius-out>${theme.radius ?? 'default'}${theme.radius !== null ? 'px' : ''}</output></label><input id="cz-radius" type="range" min="0" max="20" step="1" value="${theme.radius ?? 8}" data-radius></div>
        <div class="cz-field"><span class="cz-label">Mode</span><div class="seg cz-mode" role="group" aria-label="Preview mode">${(['auto', 'light', 'dark'] as const).map((m) => `<button type="button" data-mode="${m}" aria-pressed="${theme.mode === m}">${m === 'auto' ? 'Site' : cap(m)}</button>`).join('')}</div></div>
        <button type="button" class="btn cz-copy" data-copy-theme>${icon('palette')}Copy theme CSS</button>
      </section>
      ${o.events.length && o.live ? `<section class="cz-section"><h3>Events</h3><ul class="cz-log" data-cz-log aria-live="polite"></ul></section>` : ''}
      ${o.live ? `<footer class="cz-foot"><button type="button" class="btn primary" data-copy-live>${icon('copy')}Copy this code</button></footer>` : ''}`
    renderLog()
  }

  panel.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement
    if (t.dataset.hueRange !== undefined) {
      theme.hue = Number(t.value)
      for (const b of panel.querySelectorAll('[data-hue]')) b.setAttribute('aria-pressed', 'false')
      return applyTheme(o.stage)
    }
    if (t.dataset.radius !== undefined) {
      theme.radius = Number(t.value)
      panel.querySelector('[data-radius-out]')!.textContent = `${t.value}px`
      return applyTheme(o.stage)
    }
    const name = t.dataset.prop
    if (!name) return
    const kind = t.dataset.kind as Kind
    if (kind === 'number') return set(name, t.value === '' ? undefined : Number(t.value))
    if (kind === 'numstr') return set(name, t.value !== '' && !Number.isNaN(Number(t.value)) ? Number(t.value) : t.value)
    if (kind === 'json') {
      const err = panel.querySelector<HTMLElement>(`[data-error="${name}"]`)
      if (t.value.trim() === '') {
        if (err) err.hidden = true
        return set(name, undefined)
      }
      try {
        const v = JSON.parse(t.value)
        if (err) err.hidden = true
        return set(name, v)
      } catch {
        if (err) err.hidden = false
        return
      }
    }
    set(name, t.value)
  })
  panel.addEventListener('change', (e) => {
    const t = e.target as HTMLSelectElement
    if (t.dataset.kind === 'union') set(t.dataset.prop!, t.value || undefined)
  })
  panel.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest('button')
    if (!b) return
    if (b.dataset.kind === 'boolean') {
      const on = b.getAttribute('aria-checked') !== 'true'
      b.setAttribute('aria-checked', String(on))
      return set(b.dataset.prop!, on)
    }
    if (b.dataset.hue !== undefined) {
      theme.hue = b.dataset.hue === '' ? null : Number(b.dataset.hue)
      for (const x of panel.querySelectorAll('[data-hue]')) x.setAttribute('aria-pressed', String(x === b))
      if (theme.hue !== null) panel.querySelector<HTMLInputElement>('[data-hue-range]')!.value = String(theme.hue)
      return applyTheme(o.stage)
    }
    if (b.dataset.mode) {
      theme.mode = b.dataset.mode as Theme['mode']
      for (const x of panel.querySelectorAll('[data-mode]')) x.setAttribute('aria-pressed', String(x === b))
      return applyTheme(o.stage)
    }
    if (b.hasAttribute('data-cz-reset')) {
      values = start()
      touched = false
      theme.hue = null
      theme.radius = null
      theme.mode = 'auto'
      applyTheme(o.stage)
      render()
      if (o.live) await mount()
      o.onChange()
      return
    }
    if (b.hasAttribute('data-copy-theme')) {
      const css = themeCss()
      if (!css) return o.toast('Pick an accent or radius first')
      try {
        await navigator.clipboard.writeText(css)
        o.toast('Copied theme CSS')
      } catch {
        o.toast('Copy failed')
      }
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
      applyTheme(o.stage)
      if (o.live) await mount()
    } else {
      token++
      live?.destroy()
      live = undefined
      for (const k of ['--ui-primary', '--ui-ring', '--ui-radius']) o.stage.style.removeProperty(k)
      delete o.stage.dataset.uvScheme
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

// Gradient editor: stops on a strip, a line to turn on the picture itself, and the CSS to take away.
// Press the strip to add a stop in the colour that is there already; pull one off it to throw it away.
import { bindDrag } from '@ui-sdk/core'
import { clamp } from '../physics'
import { store } from '../store'

export type GradientKind = 'linear' | 'radial' | 'conic'
export interface GradientStop { id: string; color: string; at: number }
export interface GradientValue { kind: GradientKind; angle: number; stops: GradientStop[]; smooth?: boolean }
type Options = { value?: GradientValue; label?: string; onChange?: (e: GradientValue & { css: string }) => void }

const START: GradientValue = { kind: 'linear', angle: 120, stops: [{ id: 'a', color: '#5b5bd6', at: 0 }, { id: 'b', color: '#f2a65a', at: 100 }] }
const hex = (c: string): [number, number, number] => { const h = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(c.trim())?.[1] ?? '000000', f = h.length === 3 ? [...h].map((x) => x + x).join('') : h; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)) as [number, number, number] }
const toHex = (c: number[]) => `#${c.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')}`
const sorted = (stops: GradientStop[]) => stops.map((x, i) => [x, i] as const).sort((a, b) => a[0].at - b[0].at || a[1] - b[1]).map(([x]) => x)

/** The colour a set of stops has at a place from 0 to 100, as a hex. */
export function colorAt(stops: { color: string; at: number }[], at: number): string {
  const list = [...stops].sort((a, b) => a.at - b.at)
  if (!list.length) return '#000000'
  const next = list.findIndex((x) => x.at >= at)
  if (next === 0) return toHex(hex(list[0].color))
  if (next < 0) return toHex(hex(list.at(-1)!.color))
  const [a, b] = [list[next - 1], list[next]], t = b.at === a.at ? 1 : (at - a.at) / (b.at - a.at), [p, q] = [hex(a.color), hex(b.color)]
  return toHex(p.map((v, i) => v + (q[i] - v) * t))
}
/** A gradient as CSS. `smooth` mixes in oklab, which keeps the middle from going grey. */
export function gradientToCss({ kind, angle, stops, smooth }: GradientValue): string {
  const list = sorted(stops).map((x) => `${x.color} ${Math.round(x.at)}%`).join(', '), mix = smooth ? ' in oklab' : ''
  if (kind === 'radial') return `radial-gradient(circle at center${mix}, ${list})`
  if (kind === 'conic') return `conic-gradient(from ${Math.round(angle)}deg${mix}, ${list})`
  return `linear-gradient(${Math.round(angle)}deg${mix}, ${list})`
}

export function createGradientEditor(options: Options) {
  let opts = options
  let value: GradientValue = options.value ?? START
  let picked = value.stops[0]?.id ?? ''
  let away = ''
  let made = 0
  let copied = false
  let root: HTMLElement | undefined
  let stopDrag: (() => void) | undefined
  let unsay: ReturnType<typeof setTimeout> | undefined
  const stop = () => value.stops.find((x) => x.id === picked) ?? value.stops[0]
  const view = () => {
    const on = stop(), rad = ((value.angle - 90) * Math.PI) / 180
    return {
      label: opts.label ?? 'Gradient', kind: value.kind, angle: Math.round(value.angle), turns: value.kind !== 'radial', smooth: !!value.smooth, css: gradientToCss(value),
      strip: gradientToCss({ ...value, kind: 'linear', angle: 90, stops: value.stops.filter((x) => x.id !== away) }), copied, copyLabel: copied ? 'Copied' : 'Copy CSS',
      kx: `${(50 + Math.cos(rad) * 34).toFixed(2)}%`, ky: `${(50 + Math.sin(rad) * 34).toFixed(2)}%`,
      color: on?.color ?? '#000000', at: Math.round(on?.at ?? 0), canRemove: value.stops.length > 2,
      stops: value.stops.map((x) => ({ id: x.id, color: x.color, x: `${x.at}%`, now: Math.round(x.at), picked: x.id === on?.id, away: x.id === away, said: `${x.color} at ${Math.round(x.at)}%` })),
    }
  }
  const s = store(view())
  const fill = () => {
    const c = root?.querySelector<HTMLInputElement>('[data-slot="gradient-editor-color"]'), t = root?.querySelector<HTMLInputElement>('[data-slot="gradient-editor-hex"]'), { color } = s.getState()
    if (c && c.value !== color) c.value = color
    if (t && document.activeElement !== t && t.value !== color) t.value = color
  }
  const refresh = () => { s.set(view()); fill() }
  const set = (next: Partial<GradientValue>) => { value = { ...value, ...next }; refresh(); opts.onChange?.({ ...value, css: gradientToCss(value) }) }
  const edit = (id: string, next: Partial<GradientStop>) => set({ stops: value.stops.map((x) => (x.id === id ? { ...x, ...next } : x)) })
  const drop = (id: string) => { if (value.stops.length <= 2) return; const list = sorted(value.stops), i = list.findIndex((x) => x.id === id); picked = (list[i - 1] ?? list[i + 1]).id; set({ stops: value.stops.filter((x) => x.id !== id) }) }
  const onDown = (e: PointerEvent) => {
    if (e.button) return
    const on = e.target as Element
    if (on.closest('[data-slot="gradient-editor-view"]') && value.kind !== 'radial') {
      const r = on.closest<HTMLElement>('[data-slot="gradient-editor-view"]')!.getBoundingClientRect()
      const turn = (x: number, y: number, whole: boolean) => { let a = (Math.atan2(y - r.top - r.height / 2, x - r.left - r.width / 2) * 180) / Math.PI + 90; if (whole) a = Math.round(a / 15) * 15; set({ angle: Math.round((a + 360) % 360) }) }
      e.preventDefault()
      root?.querySelector<HTMLElement>('[data-slot="gradient-editor-knob"]')?.focus({ preventScroll: true })
      turn(e.clientX, e.clientY, e.shiftKey)
      stopDrag = bindDrag(root!, e, { onMove: (m) => turn(m.x, m.y, (m.event as PointerEvent).shiftKey), onEnd() {} })
      return
    }
    const strip = root?.querySelector<HTMLElement>('[data-slot="gradient-editor-strip"]')
    if (!strip || !on.closest('[data-slot="gradient-editor-strip"]')) return
    e.preventDefault()
    const r = strip.getBoundingClientRect(), place = (x: number) => Math.round(clamp(((x - r.left) / r.width) * 100, 0, 100) * 10) / 10
    let id = on.closest<HTMLElement>('[data-stop]')?.dataset.stop
    if (!id) { id = `s${++made}-${value.stops.length}`; const at = place(e.clientX); picked = id; set({ stops: [...value.stops, { id, at, color: colorAt(value.stops, at) }] }) } else { picked = id; refresh() }
    const mine = id
    requestAnimationFrame(() => strip.querySelector<HTMLElement>(`[data-stop="${CSS.escape(mine)}"]`)?.focus({ preventScroll: true }))
    const from = value.stops.find((x) => x.id === mine)!.at
    stopDrag = bindDrag(root!, e, {
      threshold: 2,
      onMove: (m) => {
        // Pulled well clear of the strip, it is on its way out.
        const off = value.stops.length > 2 && Math.abs(m.y - (r.top + r.height / 2)) > 64
        away = off ? mine : ''
        edit(mine, { at: place(r.left + (from / 100) * r.width + m.x - e.clientX) })
      },
      onEnd: (_, canceled) => { const gone = away === mine && !canceled; away = ''; if (gone) drop(mine); else refresh() },
    })
  }
  const onKey = (e: KeyboardEvent) => {
    const on = e.target as HTMLElement, id = on.dataset.stop, by = e.shiftKey ? 10 : 1
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? by : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -by : 0
    if (on.dataset.slot === 'gradient-editor-knob' && d) { e.preventDefault(); set({ angle: (value.angle + d + 360) % 360 }); return }
    if (!id) return
    const x = value.stops.find((v) => v.id === id)!
    if (d || e.key === 'Home' || e.key === 'End') { e.preventDefault(); edit(id, { at: e.key === 'Home' ? 0 : e.key === 'End' ? 100 : clamp(x.at + d, 0, 100) }) }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && value.stops.length > 2) { e.preventDefault(); drop(id); const next = picked; requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-stop="${CSS.escape(next)}"]`)?.focus()) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); root?.querySelector<HTMLInputElement>('[data-slot="gradient-editor-color"]')?.focus() }
  }
  const onFocus = (e: FocusEvent) => { const id = (e.target as HTMLElement).dataset.stop; if (id && id !== picked) { picked = id; refresh() } }
  const onInput = (e: Event) => {
    const f = e.target as HTMLInputElement
    if (f.dataset.slot === 'gradient-editor-color') edit(stop().id, { color: f.value })
    else if (f.dataset.slot === 'gradient-editor-hex' && /^#?([\da-f]{3}|[\da-f]{6})$/i.test(f.value.trim())) edit(stop().id, { color: toHex(hex(f.value)) })
  }
  const onLeave = (e: Event) => { if ((e.target as HTMLElement).dataset.slot === 'gradient-editor-hex') setTimeout(fill, 0) }
  return {
    ...s,
    /** `linear`, `radial` or `conic`. */
    kind(kind: string) { if (kind !== value.kind) set({ kind: kind as GradientKind }) },
    turn(angle: number) { if (Math.round(angle) !== Math.round(value.angle)) set({ angle: ((angle % 360) + 360) % 360 }) },
    place(at: number) { const x = stop(); if (x && Math.round(x.at) !== Math.round(at)) edit(x.id, { at: clamp(at, 0, 100) }) },
    remove() { drop(stop().id) },
    /** The last colour first. */
    flip() { set({ stops: value.stops.map((x) => ({ ...x, at: 100 - x.at })) }) },
    /** Mixes in oklab, or the plain way. */
    toggleSmooth() { set({ smooth: !value.smooth }) },
    async copy() {
      try { await navigator.clipboard.writeText(`background: ${gradientToCss(value)};`) } catch { return }
      copied = true
      refresh()
      clearTimeout(unsay)
      unsay = setTimeout(() => { copied = false; refresh() }, 1600)
    },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      fill()
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
      root.addEventListener('focusin', onFocus)
      root.addEventListener('focusout', onLeave)
      root.addEventListener('input', onInput)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange } },
    setValue(next?: GradientValue) { if (!next || next === opts.value) return; opts = { ...opts, value: next }; value = next; if (!next.stops.some((x) => x.id === picked)) picked = next.stops[0]?.id ?? ''; refresh() },
    setLabel(label?: string) { opts = { ...opts, label }; refresh() },
    destroy() {
      stopDrag?.()
      clearTimeout(unsay)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      root?.removeEventListener('focusin', onFocus)
      root?.removeEventListener('focusout', onLeave)
      root?.removeEventListener('input', onInput)
      root = undefined
    },
  }
}

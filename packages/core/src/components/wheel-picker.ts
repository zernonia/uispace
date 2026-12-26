// Wheel picker: columns of values on a drum, like a phone's time picker. Drag or flick a column
// and it lands where the throw carries it; the mouse wheel, a click on a value and the arrow keys
// work too. Each column is a spinbutton, so a screen reader hears its value.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { store } from '../store'
import { spring, clamp, type SpringRun } from '../physics'

export interface WheelOption { value: string; label: string }
export interface WheelColumn {
  id: string
  /** What the column holds, for screen readers: "Hour". */
  label: string
  options: WheelOption[]
}
type Options = { columns: WheelColumn[]; value?: string[]; label?: string; onValueChange?: (e: { value: string[] }) => void }

const two = (n: number) => String(n).padStart(2, '0')
/** Columns for a time of day: hours, minutes in steps, and AM/PM on a 12-hour clock. */
export function timeColumns({ step = 5, hour12 = true }: { step?: number; hour12?: boolean } = {}): WheelColumn[] {
  const opts = (list: number[]) => list.map((n) => ({ value: two(n), label: two(n) }))
  return [
    { id: 'hour', label: 'Hour', options: opts(Array.from({ length: hour12 ? 12 : 24 }, (_, i) => (hour12 ? i + 1 : i))) },
    { id: 'minute', label: 'Minute', options: opts(Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step)) },
    ...(hour12 ? [{ id: 'period', label: 'AM or PM', options: [{ value: 'AM', label: 'AM' }, { value: 'PM', label: 'PM' }] }] : []),
  ]
}

const ROW = 36 // px a drag travels per value: the height of a row in the theme

export function createWheelPicker(options: Options) {
  let opts = options
  let columns = options.columns ?? []
  let root: HTMLElement | undefined
  let watch: MutationObserver | undefined
  let wheelIdle: ReturnType<typeof setTimeout> | undefined
  const stops = new Map<string, () => void>()
  const pos = new Map<string, number>()
  const runs = new Map<string, SpringRun>()
  const indexIn = (c: WheelColumn, v: string | undefined) => Math.max(0, c.options.findIndex((o) => o.value === v))
  let picked = columns.map((c, i) => indexIn(c, options.value?.[i]))
  const view = () => ({
    label: opts.label ?? 'Pick a value',
    columns: columns.map((c, i) => ({
      id: c.id,
      label: c.label,
      last: c.options.length - 1,
      index: picked[i],
      text: c.options[picked[i]]?.label ?? '',
      options: c.options.map((o, n) => ({ id: o.value, label: o.label, i: n, on: n === picked[i] })),
    })),
  })
  const s = store(view())
  const colOf = (id: string) => root?.querySelector<HTMLElement>(`[data-slot="wheel-picker-column"][data-id="${CSS.escape(id)}"]`)
  const paint = (id: string) => colOf(id)?.style.setProperty('--pos', (pos.get(id) ?? 0).toFixed(3))
  const paintAll = () => columns.forEach((c, i) => {
    if (!pos.has(c.id)) pos.set(c.id, picked[i])
    paint(c.id)
  })
  // The value under the strip changes while the drum turns, so it can be read (and heard) live.
  const show = (id: string) => {
    const i = columns.findIndex((c) => c.id === id)
    const at = clamp(Math.round(pos.get(id) ?? 0), 0, columns[i].options.length - 1)
    if (at === picked[i]) return false
    picked = picked.map((p, n) => (n === i ? at : p))
    s.set(view())
    return true
  }
  const emit = () => opts.onValueChange?.({ value: columns.map((c, i) => c.options[picked[i]]?.value ?? '') })
  let before = ''
  const key = () => picked.join()
  const settle = (id: string, target: number, velocity = 0, tell = true) => {
    const col = columns.find((c) => c.id === id)
    if (!col) return
    const to = clamp(Math.round(target), 0, col.options.length - 1)
    const from = pos.get(id) ?? 0
    runs.get(id)?.stop()
    if (tell) before ||= key()
    // The value is told as the drum comes to rest, not when the last sub-pixel has settled.
    let told = !tell
    const run = spring(from, to, velocity, (p) => {
      pos.set(id, p)
      paint(id)
      show(id)
      if (told || Math.abs(p - to) > 0.02) return
      told = true
      queueMicrotask(() => done())
    }, { response: 0.4, damping: 0.9, el: root })
    const done = () => {
      if (runs.get(id) !== run) return
      if (before && before !== key()) emit()
      before = ''
    }
    runs.set(id, run)
  }
  const target = (e: Event) => (e.target as Element).closest<HTMLElement>('[data-slot="wheel-picker-column"]')
  const onDown = (e: PointerEvent) => {
    const el = target(e)
    if (!el || e.button !== 0) return
    const id = el.dataset.id!
    const last = columns.find((c) => c.id === id)!.options.length - 1
    const row = el.querySelector<HTMLElement>('[data-slot="wheel-picker-option"]')?.offsetHeight || ROW
    runs.get(id)?.stop()
    runs.delete(id)
    before ||= key()
    const start = pos.get(id) ?? 0
    const tracker = createVelocityTracker()
    let moved = false
    stops.get(id)?.()
    stops.set(id, bindDrag(el, e, {
      threshold: 3,
      onStart: () => { moved = true; el.toggleAttribute('data-dragging', true) },
      onMove: (p) => {
        tracker.add(p.event.timeStamp, p.y)
        const raw = start - (p.y - e.clientY) / row
        // Past either end it resists.
        pos.set(id, raw < 0 ? raw * 0.35 : raw > last ? last + (raw - last) * 0.35 : raw)
        paint(id)
        show(id)
      },
      onEnd: (end) => {
        el.removeAttribute('data-dragging')
        const v = -tracker.velocity(end.timeStamp) / row
        if (moved) settle(id, (pos.get(id) ?? 0) + projectDistance(v, 0.996), v)
      },
    }))
    // A press without a drag picks the value it landed on.
    const up = (u: PointerEvent) => {
      if (moved) return
      const r = el.getBoundingClientRect()
      settle(id, start + Math.round((u.clientY - (r.top + r.height / 2)) / row))
    }
    el.addEventListener('pointerup', up, { once: true })
  }
  const onWheel = (e: WheelEvent) => {
    const el = target(e)
    if (!el) return
    e.preventDefault()
    const id = el.dataset.id!
    const last = columns.find((c) => c.id === id)!.options.length - 1
    runs.get(id)?.stop()
    runs.delete(id)
    before ||= key()
    pos.set(id, clamp((pos.get(id) ?? 0) + e.deltaY / (e.deltaMode ? 3 : 100), 0, last))
    paint(id)
    show(id)
    clearTimeout(wheelIdle)
    wheelIdle = setTimeout(() => settle(id, pos.get(id) ?? 0), 130)
  }
  const onKey = (e: KeyboardEvent) => {
    const el = target(e)
    if (!el) return
    const id = el.dataset.id!
    const i = columns.findIndex((c) => c.id === id)
    const last = columns[i].options.length - 1
    const step = ({ ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5, Home: -last, End: last } as Record<string, number>)[e.key]
    if (step !== undefined) {
      e.preventDefault()
      const now = Math.round(aim.get(id) ?? pos.get(id) ?? 0)
      const to = clamp(now + step, 0, last)
      aim.set(id, to)
      settle(id, to)
      void runs.get(id)?.done.then(() => aim.delete(id))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      const next = columns[i + (e.key === 'ArrowRight' ? 1 : -1)]
      if (next) colOf(next.id)?.focus()
    }
  }
  // Where a run of key presses is heading, so holding an arrow doesn't wait for the drum.
  const aim = new Map<string, number>()
  return {
    ...s,
    mount(el?: HTMLElement) {
      if (!el) return
      root = el
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('wheel', onWheel, { passive: false })
      el.addEventListener('keydown', onKey)
      paintAll()
      watch = new MutationObserver(paintAll)
      watch.observe(el, { childList: true, subtree: true })
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange }
    },
    setLabel(label: string | undefined) {
      opts = { ...opts, label }
      s.set(view())
    },
    setColumns(next: WheelColumn[]) {
      if (next === columns) return
      const had = columns.map((c, i) => [c.id, c.options[picked[i]]?.value] as const)
      const fresh = !columns.length
      columns = next ?? []
      picked = columns.map((c, i) => indexIn(c, fresh ? opts.value?.[i] : had.find(([id]) => id === c.id)?.[1]))
      columns.forEach((c, i) => pos.set(c.id, picked[i]))
      s.set(view())
      paintAll()
    },
    setValue(value: string[] | undefined) {
      opts = { ...opts, value }
      if (!value) return
      columns.forEach((c, i) => {
        const to = c.options.findIndex((o) => o.value === value[i])
        if (to < 0 || (to === picked[i] && !runs.has(c.id))) return
        if (root) settle(c.id, to, 0, false)
        else { picked = picked.map((p, n) => (n === i ? to : p)); pos.set(c.id, to); s.set(view()) }
      })
    },
    /** Turn a column to a value: pass the column id and the value. */
    pick(column: string, value: string) {
      const c = columns.find((x) => x.id === column)
      const to = c?.options.findIndex((o) => o.value === value) ?? -1
      if (to >= 0) settle(column, to)
    },
    destroy() {
      watch?.disconnect()
      clearTimeout(wheelIdle)
      runs.forEach((r) => r.stop())
      stops.forEach((f) => f())
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('wheel', onWheel)
      root?.removeEventListener('keydown', onKey)
    },
  }
}

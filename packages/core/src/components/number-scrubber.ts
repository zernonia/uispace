// Number scrubber: a number you change by dragging it, as design tools do. Shift goes ten times as far,
// Alt a tenth. Type into it too, sums included. With a ruler it is a dial you can flick, and whatever you
// put inside can follow `--value` in CSS alone.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'
import { store } from '../store'

type Options = {
  value?: number
  min?: number
  max?: number
  step?: number
  label?: string
  unit?: string
  ruler?: boolean
  disabled?: boolean
  onValueChange?: (e: { value: number }) => void
  onCommit?: (e: { value: number }) => void
}
/** Pixels between two marks on the ruler. */
const MARK = 9

/** Works out a typed number or a small sum: `12`, `1,5`, `(3+4)*2`, `50%` of what it was. NaN when it isn't one. */
export function readNumber(input: string, was = 0): number {
  const src = input.replace(/,/g, '.').replace(/×/g, '*').replace(/([\d)])\s*x\s*(?=[\d(.])/gi, '$1*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\s+/g, '')
  let i = 0
  const atom = (): number => {
    if (src[i] === '-') { i++; return -atom() }
    if (src[i] === '+') { i++; return atom() }
    if (src[i] === '(') { i++; const v = sum(); if (src[i] !== ')') return NaN; i++; return v }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(i))
    if (!m) return NaN
    i += m[0].length
    if (src[i] === '%') { i++; return (Number(m[0]) / 100) * was }
    return Number(m[0])
  }
  const product = (): number => { let v = atom(); while (src[i] === '*' || src[i] === '/') { const op = src[i++], b = atom(); v = op === '*' ? v * b : v / b } return v }
  const sum = (): number => { let v = product(); while (src[i] === '+' || src[i] === '-') { const op = src[i++], b = product(); v = op === '+' ? v + b : v - b } return v }
  const v = sum()
  // A unit left at the end ("12px") is fine; anything else isn't a number.
  return i > 0 && /^[a-z°%]*$/i.test(src.slice(i)) && Number.isFinite(v) ? v : NaN
}

export function createNumberScrubber(options: Options) {
  let opts = options
  let value = options.value ?? 0
  let typed: string | null = null
  let root: HTMLElement | undefined
  let run: SpringRun | undefined
  let stopDrag: (() => void) | undefined
  let dragging = false
  // The ruler goes on moving between two steps.
  let shown = value
  const step = () => opts.step ?? 1
  const lo = () => opts.min ?? -Infinity
  const hi = () => opts.max ?? Infinity
  const places = () => { const t = String(step()); const e = /e-(\d+)$/.exec(t); return e ? Number(e[1]) : (t.split('.')[1]?.length ?? 0) }
  const snap = (v: number, by = step()) => clamp(Number((Math.round(v / by) * by).toFixed(Math.max(places(), String(by).split('.')[1]?.length ?? 0))), lo(), hi())
  const print = (v: number) => String(Number(v.toFixed(6)))
  const view = () => ({
    value, text: typed ?? `${print(value)}${opts.unit ?? ''}`, label: opts.label ?? 'Value', ruler: !!opts.ruler, disabled: !!opts.disabled, dragging,
    said: `${print(value)}${opts.unit ? ` ${opts.unit}` : ''}`, min: opts.min, max: opts.max,
  })
  const s = store(view())
  const field = () => root?.querySelector<HTMLInputElement>('[data-slot="number-scrubber-input"]') ?? null
  const write = () => { const f = field(), text = s.getState().text; if (f && f.value !== text) f.value = text }
  const refresh = () => { s.set(view()); write() }
  const paint = () => {
    root?.style.setProperty('--value', print(Number(shown.toFixed(3))))
    // How far the ruler has slid, in marks; five marks repeat.
    const at = shown / step()
    root?.style.setProperty('--slide', `${(-at * MARK).toFixed(2)}px`)
    if (Number.isFinite(lo()) && Number.isFinite(hi())) { root?.style.setProperty('--from', `${((lo() / step() - at) * MARK).toFixed(2)}px`); root?.style.setProperty('--to', `${((hi() / step() - at) * MARK).toFixed(2)}px`) }
  }
  const put = (v: number) => { if (v === value) return; value = v; refresh(); opts.onValueChange?.({ value }) }
  const commit = () => opts.onCommit?.({ value })
  /** Slides the ruler to a number. A flick reads out each step it passes; a set number is there at once. */
  const glide = (to: number, speed = 0, flick = false) => {
    run?.stop()
    const mine = spring(shown, to, speed, (n) => { shown = n; paint(); if (flick) put(snap(n)) }, { response: speed ? 0.7 : 0.32, damping: 1, el: root })
    run = mine
    void mine.done.then(() => { if (run !== mine) return; run = undefined; shown = to; paint(); if (flick) { put(to); commit() } })
  }
  const set = (v: number) => { if (Number.isNaN(v)) return; put(v); glide(v); commit() }
  const onDown = (e: PointerEvent) => {
    const on = e.target as Element, input = field()
    if (e.button || opts.disabled || !on.closest('[data-slot="number-scrubber-field"], [data-slot="number-scrubber-ruler"]')) return
    // While it is being typed in, the pointer picks text.
    if (on === input && document.activeElement === input) return
    if (on === input) e.preventDefault()
    run?.stop()
    const ruler = !!on.closest('[data-slot="number-scrubber-ruler"]'), v = createVelocityTracker()
    let last = e.clientX, raw = shown, pace = 1
    stopDrag = bindDrag(root!, e, {
      threshold: 3,
      onStart: () => { dragging = true; root?.setAttribute('data-dragging', ''); refresh() },
      onMove: (m) => {
        const by = m.x - last
        last = m.x
        v.add(m.event.timeStamp, m.x)
        const key = m.event as PointerEvent
        pace = key.shiftKey ? 10 : key.altKey ? 0.1 : 1
        // A ruler is pushed under its needle; a field is pulled along.
        raw += ruler ? (-by / MARK) * step() : (by / 4) * step() * pace
        const near = clamp(raw, lo(), hi())
        // Past either end it gives a little, and no more.
        shown = ruler ? near + (raw - near) * 0.25 : near
        if (!ruler) raw = near
        paint()
        put(snap(shown, !ruler && pace === 0.1 ? step() / 10 : step()))
      },
      onEnd: (end) => {
        dragging = false
        root?.removeAttribute('data-dragging')
        refresh()
        const speed = ruler ? (-v.velocity(end.timeStamp) / MARK) * step() : 0
        const to = ruler ? snap(clamp(raw, lo(), hi()) + (projectDistance(speed * 1000, 0.994) / 1000)) : value
        glide(to, speed, ruler)
        if (!ruler) commit()
      },
    })
    // A press that isn't a drag starts typing.
    if (!ruler) window.addEventListener('pointerup', () => { if (!dragging && Math.abs(last - e.clientX) < 3 && on.closest('[data-slot="number-scrubber-field"]')) { input?.focus(); input?.select() } }, { once: true, capture: true })
  }
  const onKey = (e: KeyboardEvent) => {
    if (opts.disabled) return
    const by = step() * (e.shiftKey ? 10 : e.altKey ? 0.1 : 1)
    const to = e.key === 'ArrowUp' ? value + by : e.key === 'ArrowDown' ? value - by : e.key === 'PageUp' ? value + step() * 10 : e.key === 'PageDown' ? value - step() * 10 : e.key === 'Home' && typed === null && Number.isFinite(lo()) ? lo() : e.key === 'End' && typed === null && Number.isFinite(hi()) ? hi() : NaN
    if (e.key === 'Enter') { api.finish(); field()?.select(); return }
    if (e.key === 'Escape' && typed !== null) { e.stopPropagation(); typed = null; refresh(); return }
    if (Number.isNaN(to)) return
    e.preventDefault()
    typed = null
    set(snap(to, e.altKey ? step() / 10 : step()))
    refresh()
  }
  const onType = (e: Event) => { if (e.target === field()) typed = field()!.value }
  const onLeave = () => api.finish()
  const api = {
    ...s,
    /** Sets the number, held to its limits and steps. */
    set(v: number) { set(snap(v)) },
    finish() { if (typed === null) return; const v = readNumber(typed, value); typed = null; if (!Number.isNaN(v)) set(clamp(v, lo(), hi())); refresh() },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      paint()
      write()
      root.addEventListener('input', onType)
      root.addEventListener('focusout', onLeave)
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onValueChange: next.onValueChange ?? opts.onValueChange, onCommit: next.onCommit ?? opts.onCommit } },
    setValue(v?: number) { if (v === undefined || v === value) return; value = v; refresh(); if (!dragging && !run) { shown = v; paint() } else if (!dragging) glide(v) },
    setMin(min?: number) { opts = { ...opts, min }; refresh(); paint() },
    setMax(max?: number) { opts = { ...opts, max }; refresh(); paint() },
    setStep(st?: number) { opts = { ...opts, step: st }; refresh(); paint() },
    setLabel(label?: string) { opts = { ...opts, label }; refresh() },
    setUnit(unit?: string) { opts = { ...opts, unit }; refresh() },
    setRuler(ruler?: boolean) { opts = { ...opts, ruler }; refresh() },
    setDisabled(disabled?: boolean) { opts = { ...opts, disabled }; refresh() },
    destroy() { const was = run; run = undefined; was?.stop(); stopDrag?.(); root?.removeEventListener('pointerdown', onDown); root?.removeEventListener('keydown', onKey); root?.removeEventListener('input', onType); root?.removeEventListener('focusout', onLeave); root = undefined },
  }
  return api
}

// A ratio slider: one bar split in two at the ratio, with a divider to drag (or press anywhere on
// the bar, or use the arrow keys). Each side carries its label and share; when a side gets too
// narrow for its label, the label steps off the bar and sits under it. The split eases after the
// pointer, and an optional soft tick plays every few percent.
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { define } from '../define'
import { follow } from '../follow'

type Options = {
  value?: number
  leftLabel?: string
  rightLabel?: string
  step?: number
  disabled?: boolean
  /** A soft tick every `tickEvery` percent while the ratio moves. */
  sound?: boolean
  onChange?: (e: { value: number; left: number; right: number }) => void
}

const clamp = (v: number) => Math.max(0, Math.min(100, v))

export function createRatioSlider(options: Options) {
  type Local = { value: number | null; compactLeft: boolean; compactRight: boolean }
  const view = (p: Options, l: Local) => {
    const value = Math.round(clamp(l.value ?? p.value ?? 60))
    return {
      value,
      right: 100 - value,
      leftLabel: p.leftLabel ?? 'Rich',
      rightLabel: p.rightLabel ?? 'Light',
      disabled: !!p.disabled,
      compactLeft: l.compactLeft,
      compactRight: l.compactRight,
      label: `${p.leftLabel ?? 'Rich'} to ${p.rightLabel ?? 'Light'}`,
      valueText: `${p.leftLabel ?? 'Rich'} ${value}%, ${p.rightLabel ?? 'Light'} ${100 - value}%`,
    }
  }

  let root: HTMLElement | undefined
  let audio: AudioContext | undefined
  let lastTick = -1
  const tick = () => {
    try {
      audio ??= new AudioContext()
      const o = audio.createOscillator()
      const g = audio.createGain()
      const t = audio.currentTime
      o.frequency.value = 1800
      g.gain.setValueAtTime(0.04, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03)
      o.connect(g).connect(audio.destination)
      o.start(t)
      o.stop(t + 0.04)
    } catch { /* no audio: stay silent */ }
  }

  // The split shown on screen eases after the value; labels step off once their side is too narrow.
  const shown = follow({ r: view(options, { value: null, compactLeft: false, compactRight: false }).value }, ({ r }) => {
    root?.style.setProperty('--ratio', `${r.toFixed(2)}%`)
    measure(r)
  }, 70)
  let ctxRef: { local(): Local; update(n: Partial<Local>): void } | undefined
  const measure = (r: number) => {
    const bar = root?.querySelector<HTMLElement>('[data-slot=ratio-slider-bar]')
    if (!bar || !ctxRef) return
    const w = bar.clientWidth
    const need = (slot: string) => (root!.querySelector<HTMLElement>(`[data-slot=${slot}] [data-slot=ratio-slider-label]`)?.scrollWidth ?? 0) + 28
    const compactLeft = (w * r) / 100 < need('ratio-slider-left')
    const compactRight = (w * (100 - r)) / 100 < need('ratio-slider-right')
    const l = ctxRef.local()
    if (compactLeft !== l.compactLeft || compactRight !== l.compactRight) ctxRef.update({ compactLeft, compactRight })
  }

  const api = define(options, {
    props: ['value', 'leftLabel', 'rightLabel', 'step', 'disabled', 'sound'],
    defaults: { leftLabel: 'Rich', rightLabel: 'Light', step: 1 },
    local: { value: null, compactLeft: false, compactRight: false } as Local,
    view,
    actions: (ctx) => {
      ctxRef = ctx
      return {
        /** A new `value` from outside: show it (easing), without a change event. */
        sync(v: number | undefined) {
          if (v === undefined) return
          ctx.update({ value: clamp(v) })
          shown.set({ r: clamp(v) })
        },
        /** Set the ratio (0–100). Eases on screen unless `snap`. */
        to(v: number, snap = false) {
          const p = ctx.props()
          if (p.disabled) return
          const step = p.step || 1
          const value = clamp(Math.round(v / step) * step)
          const was = view(p, ctx.local()).value
          ctx.update({ value })
          if (snap) shown.snap({ r: value })
          else shown.set({ r: value })
          if (value === was) return
          const band = Math.floor(value / 5)
          if (p.sound && band !== lastTick) tick()
          lastTick = band
          ctx.emit('change', { value, left: value, right: 100 - value })
        },
      }
    },
    mount(el, ctx, actions) {
      root = el
      if (!el) return
      const bar = el.querySelector<HTMLElement>('[data-slot=ratio-slider-bar]')!
      const handle = el.querySelector<HTMLElement>('[data-slot=ratio-slider-handle]')!
      const value = () => view(ctx.props(), ctx.local()).value
      shown.snap({ r: value() })
      const at = (x: number) => {
        const r = bar.getBoundingClientRect()
        return ((x - r.left) / r.width) * 100
      }
      let stop: (() => void) | undefined
      const onDown = (e: PointerEvent) => {
        if (ctx.props().disabled || e.button !== 0) return
        e.preventDefault()
        handle.focus({ preventScroll: true })
        actions.to(at(e.clientX))
        el.setAttribute('data-dragging', '')
        stop = bindDrag(bar, e, {
          threshold: 0,
          onMove: (m) => actions.to(at(m.x)),
          onEnd: () => el.removeAttribute('data-dragging'),
        })
      }
      const onKey = (e: KeyboardEvent) => {
        const step = ctx.props().step || 1
        const d: Record<string, number> = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -10, PageUp: 10, Home: -100, End: 100 }
        if (!(e.key in d)) return
        e.preventDefault()
        actions.to(value() + d[e.key])
      }
      // A little press: the divider squeezes when grabbed.
      const onPress = () => {
        if (ctx.props().disabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        animate(handle, { scaleY: [1, 0.82, 1], duration: 320, ease: 'outBack' })
      }
      const ro = new ResizeObserver(() => measure(value()))
      ro.observe(bar)
      bar.addEventListener('pointerdown', onDown)
      bar.addEventListener('pointerdown', onPress)
      handle.addEventListener('keydown', onKey)
      requestAnimationFrame(() => measure(value()))
      return () => {
        stop?.()
        shown.stop()
        ro.disconnect()
        bar.removeEventListener('pointerdown', onDown)
        bar.removeEventListener('pointerdown', onPress)
        handle.removeEventListener('keydown', onKey)
        audio?.close().catch(() => {})
        root = undefined
      }
    },
  })
  // A controlled `value` eases to its new place too.
  // Adapters may hand the same prop again on re-render; only a different one moves the split.
  const setValue = api.setValue
  let given = options.value
  return { ...api, setValue(v: number | undefined) { if (v === given) return; given = v; setValue(v); api.sync(v) } }
}

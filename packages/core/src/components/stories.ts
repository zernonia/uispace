// Stories: full-height pictures that move on by themselves, with a bar for each. Tap the sides to
// step, hold to stop the clock, swipe across to skip and down to put it away.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { store } from '../store'
import { spring, clamp, type SpringRun } from '../physics'

export interface Story { id: string; image: string; alt?: string; title?: string; text?: string; seconds?: number }
type Options = { items: Story[]; index?: number; seconds?: number; author?: string; avatar?: string; time?: string; onChange?: (e: { index: number; item: Story }) => void; onClose?: (e: { swiped: boolean }) => void; onEnd?: (e: object) => void }

export function createStories(options: Options) {
  let opts = options
  let items = options.items ?? []
  let root: HTMLElement | undefined
  let at = clamp(options.index ?? 0, 0, Math.max(0, items.length - 1))
  let part = 0
  let frame = 0
  let last = 0
  let held = false
  let away = false
  let stopDrag: (() => void) | undefined
  let run: SpringRun | undefined
  let io: IntersectionObserver | undefined
  const quiet = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const s = store({ items: [] as { id: string; i: number; image: string; alt: string; on: boolean; near: boolean; seen: boolean }[], title: '', text: '', key: '', index: at, paused: false, author: options.author ?? '', avatar: options.avatar ?? '', time: options.time ?? '', label: '' })
  const draw = () => {
    const it = items[at]
    s.set({
      items: items.map((x, i) => ({ id: x.id, i, image: x.image, alt: x.alt ?? '', on: i === at, near: Math.abs(i - at) < 2, seen: i < at })),
      title: it?.title ?? '', text: it?.text ?? '', key: it?.id ?? '', index: at, label: `Story ${at + 1} of ${items.length}`,
    })
  }
  const bar = () => root?.style.setProperty('--part', part.toFixed(4))
  const idle = () => held || away || s.getState().paused || !items.length
  const tick = (t: number) => {
    frame = 0
    const dt = last ? Math.min(100, t - last) : 0
    last = t
    if (idle()) { last = 0; return }
    part += dt / 1000 / (items[at]?.seconds ?? opts.seconds ?? 5)
    if (part >= 1) {
      if (at < items.length - 1) go(at + 1)
      else { part = 1; bar(); s.set({ paused: true }); opts.onEnd?.({}); return }
    }
    bar()
    frame = requestAnimationFrame(tick)
  }
  const play = () => { if (!frame && !idle()) { last = 0; frame = requestAnimationFrame(tick) } }
  const go = (i: number) => {
    const to = clamp(i, 0, items.length - 1)
    part = 0
    if (to !== at) {
      at = to
      draw()
      opts.onChange?.({ index: at, item: items[at] })
    }
    bar()
    play()
  }
  const stage = () => root?.querySelector<HTMLElement>('[data-slot="stories-stage"]') ?? null
  const place = (x: number, y: number) => {
    const el = stage()
    if (!el) return
    const k = Math.min(1, Math.abs(y) / 400)
    el.style.transform = x || y ? `translate(${(x * 0.6).toFixed(1)}px, ${y.toFixed(1)}px) scale(${(1 - k * 0.12).toFixed(3)}) rotate(${(x * 0.012).toFixed(2)}deg)` : ''
  }
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as Element).closest('button, a')) return
    const el = stage()
    if (!el || !el.contains(e.target as Node)) return
    run?.stop()
    held = true
    const began = performance.now()
    const tracker = createVelocityTracker()
    let moved = false
    let x = 0
    let y = 0
    root?.toggleAttribute('data-held', true)
    stopDrag?.()
    const let_go = () => { held = false; root?.removeAttribute('data-held') }
    stopDrag = bindDrag(el, e, {
      threshold: 8,
      onStart: () => { moved = true },
      onMove: (p) => {
        x = p.x - e.clientX
        y = Math.max(0, p.y - e.clientY)
        // One way at a time: across to skip, or down to put it away.
        if (Math.abs(x) > y) y = 0; else x = 0
        tracker.add(p.event.timeStamp, Math.abs(x) > y ? p.x : p.y)
        place(x, y)
      },
      onEnd: (end) => {
        let_go()
        const v = tracker.velocity(end.timeStamp)
        if (moved) {
          if (y > 110 || (y > 30 && v > 0.5)) opts.onClose?.({ swiped: true })
          else if (Math.abs(x) > 60 || (Math.abs(x) > 20 && Math.abs(v) > 0.4)) go(at + (x < 0 ? 1 : -1))
          const [fx, fy] = [x, y]
          run = spring(1, 0, 0, (k) => place(fx * k, fy * k), { response: 0.35, damping: 0.8, el })
        }
        play()
      },
    })
    const up = (u: PointerEvent) => {
      let_go()
      // A quick press steps; a long one only held the clock.
      if (!moved && u.type === 'pointerup' && performance.now() - began < 260) {
        const r = el.getBoundingClientRect()
        const back = (u.clientX - r.left) / r.width < 0.32
        if (back) go(at - 1)
        else if (at < items.length - 1) go(at + 1)
        else opts.onClose?.({ swiped: false })
      }
      play()
    }
    el.addEventListener('pointerup', up, { once: true })
  }
  const pause = (paused = !s.getState().paused) => {
    if (!paused && part >= 1) { s.set({ paused }); return go(0) }
    s.set({ paused })
    play()
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(at + 1)
    else if (e.key === 'ArrowLeft') go(at - 1)
    else if (e.key === ' ' && e.target === root) pause()
    else if (e.key === 'Escape') opts.onClose?.({ swiped: false })
    else return
    e.preventDefault()
  }
  const onHide = () => { away = document.hidden; play() }
  draw()
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      // With less motion asked for, nothing moves on by itself.
      if (quiet()) s.set({ paused: true })
      bar()
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('keydown', onKey)
      document.addEventListener('visibilitychange', onHide)
      io = new IntersectionObserver(([x]) => { away = !x.isIntersecting; play() }, { threshold: 0.4 })
      io.observe(el)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange, onClose: next.onClose ?? opts.onClose, onEnd: next.onEnd ?? opts.onEnd } },
    setItems(next: Story[]) { if (next === items) return; items = next ?? []; at = clamp(at, 0, Math.max(0, items.length - 1)); draw(); play() },
    setIndex(i: number | undefined) { if (i !== undefined && i !== at) { part = 0; at = clamp(i, 0, items.length - 1); draw(); bar(); play() } },
    setSeconds(seconds: number | undefined) { opts = { ...opts, seconds } },
    setAuthor(v: string | undefined) { s.set({ author: v ?? '' }) },
    setAvatar(v: string | undefined) { s.set({ avatar: v ?? '' }) },
    setTime(v: string | undefined) { s.set({ time: v ?? '' }) },
    /** Go to a story by its index. */
    go,
    pause: () => pause(),
    close() { opts.onClose?.({ swiped: false }) },
    destroy() {
      cancelAnimationFrame(frame)
      run?.stop()
      stopDrag?.()
      io?.disconnect()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    },
  }
}

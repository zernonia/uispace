// Tour: a guided walk through an interface. A spotlight glides from one target to the
// next (targets are found inside the component by selector), with a card explaining each.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface TourStep { id: string; target: string; title: string; body: string }

const SPRING = { type: 'spring', stiffness: 260, damping: 28 } as const

export function createTour(options: { steps: TourStep[]; open?: boolean; onFinish?: (e: { completed: boolean }) => void }) {
  let opts = options
  let steps = options.steps ?? []
  let root: HTMLElement | undefined
  const snap = (index: number, open: boolean) => ({ open, index, step: steps[index] ?? null, count: steps.length, number: index + 1, first: index === 0, last: index === steps.length - 1 })
  const s = store(snap(0, !!options.open))
  const place = (instant = false) => {
    if (!root || !s.getState().open) return
    const step = s.getState().step
    const stage = root.querySelector<HTMLElement>('[data-slot="tour-stage"]')
    const spot = root.querySelector<HTMLElement>('[data-slot="tour-spotlight"]')
    const card = root.querySelector<HTMLElement>('[data-slot="tour-card"]')
    const target = step && stage?.querySelector<HTMLElement>(step.target)
    if (!stage || !spot || !card || !target) return
    const base = stage.getBoundingClientRect()
    const r = target.getBoundingClientRect()
    const pad = 6
    const box = { x: r.left - base.left - pad, y: r.top - base.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 }
    // The card sits below the target, or above it when there is no room.
    const below = box.y + box.h + 12 + card.offsetHeight <= base.height + 40
    const cx = Math.max(0, Math.min(base.width - card.offsetWidth, box.x + box.w / 2 - card.offsetWidth / 2))
    const cy = below ? box.y + box.h + 12 : Math.max(0, box.y - card.offsetHeight - 12)
    const still = instant || matchMedia('(prefers-reduced-motion: reduce)').matches
    const to = { left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px` }
    if (still) {
      Object.assign(spot.style, to)
      Object.assign(card.style, { transform: `translate(${cx}px, ${cy}px)` })
    } else {
      animate(spot, { ...to, ...timing(SPRING, spot) })
      animate(card, { translateX: cx, translateY: cy, ...timing(SPRING, card) })
    }
  }
  const go = (index: number) => {
    const first = !s.getState().open
    s.set(snap(Math.max(0, Math.min(steps.length - 1, index)), true))
    requestAnimationFrame(() => place(first))
  }
  const onKey = (e: KeyboardEvent) => {
    if (!s.getState().open) return
    if (e.key === 'ArrowRight') go(s.getState().index + 1)
    else if (e.key === 'ArrowLeft') go(s.getState().index - 1)
    else if (e.key === 'Escape') api.close()
    else return
    e.preventDefault()
  }
  const sizes = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => place(true)) : undefined
  const api = {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('keydown', onKey)
      if (el) sizes?.observe(el)
      if (s.getState().open) requestAnimationFrame(() => place(true))
    },
    setOptions(next: { onFinish?: (e: { completed: boolean }) => void }) {
      opts = { ...opts, ...next }
    },
    setSteps(next: TourStep[]) {
      steps = next ?? []
      s.set(snap(Math.min(s.getState().index, Math.max(0, steps.length - 1)), s.getState().open))
    },
    setOpen(next: boolean | undefined) {
      if (next && !s.getState().open) go(0)
      else if (!next && s.getState().open) s.set(snap(s.getState().index, false))
    },
    start() {
      go(0)
      requestAnimationFrame(() => root?.querySelector<HTMLElement>('[data-slot="tour-card"]')?.focus())
    },
    next() {
      if (s.getState().last) return api.finish()
      go(s.getState().index + 1)
    },
    back() {
      go(s.getState().index - 1)
    },
    finish() {
      s.set(snap(s.getState().index, false))
      opts.onFinish?.({ completed: true })
    },
    close() {
      s.set(snap(s.getState().index, false))
      opts.onFinish?.({ completed: false })
    },
    destroy() {
      root?.removeEventListener('keydown', onKey)
      sizes?.disconnect()
    },
  }
  return api
}

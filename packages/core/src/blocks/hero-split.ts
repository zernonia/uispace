// Hero, split: copy, a checklist and a call to action on one side; a stack of interface cards
// on the other that leans toward the pointer.
import { store } from '../store'
import { follow } from '../follow'
import { onVisible } from './reveal'

type Options = { title: string; subtitle?: string; points?: string[]; cta?: string; /** A picture in place of the drawn cards. */ image?: string; alt?: string; onAction?: (e: { action: 'primary' }) => void }

export function createHeroSplit(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let stop = () => {}
  const points = (p?: string[]) => (p ?? []).map((text, i) => ({ id: `${i}`, text, index: i }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', points: points(options.points), cta: options.cta ?? 'Start free', image: options.image ?? '', alt: options.alt ?? '', visible: false })
  const tilt = follow({ x: 0, y: 0 }, (v) => {
    root?.style.setProperty('--tilt-x', `${v.x.toFixed(2)}deg`)
    root?.style.setProperty('--tilt-y', `${v.y.toFixed(2)}deg`)
  }, 140)
  const onMove = (e: PointerEvent) => {
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = root.getBoundingClientRect()
    tilt.set({ x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 14 })
  }
  const onLeave = () => tilt.set({ x: 0, y: 0 })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointermove', onMove)
      el?.addEventListener('pointerleave', onLeave)
      stop = onVisible(el, () => s.set({ visible: true }), 0.1)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPoints: (v: string[] | undefined) => s.set({ points: points(v) }),
    setImage: (v: string | undefined) => s.set({ image: v ?? '' }),
    setAlt: (v: string | undefined) => s.set({ alt: v ?? '' }),
    setCta: (v: string | undefined) => s.set({ cta: v ?? 'Start free' }),
    act() {
      opts.onAction?.({ action: 'primary' })
    },
    destroy() {
      stop()
      tilt.stop()
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}

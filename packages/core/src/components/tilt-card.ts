// Tilt card: the card turns toward the pointer in 3D with a soft glare where the light
// would catch it, and settles flat when the pointer leaves.
import { follow } from '../follow'

export interface TiltCardOptions {
  /** Largest tilt in degrees. Default 10. */
  max?: number
}

export interface TiltCard {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setMax(max: number | undefined): void
  destroy(): void
}

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createTiltCard(options: TiltCardOptions = {}): TiltCard {
  let max = options.max ?? 10
  let root: HTMLElement | undefined
  const motion = follow({ rx: 0, ry: 0, gx: 50, gy: 50, glare: 0 }, (v) => {
    const s = root?.style
    if (!s) return
    s.setProperty('--tilt-x', `${v.rx.toFixed(3)}deg`)
    s.setProperty('--tilt-y', `${v.ry.toFixed(3)}deg`)
    s.setProperty('--glare-x', `${v.gx.toFixed(2)}%`)
    s.setProperty('--glare-y', `${v.gy.toFixed(2)}%`)
    s.setProperty('--glare', v.glare.toFixed(3))
  }, 100)
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    motion.set({ rx: (0.5 - py) * 2 * max, ry: (px - 0.5) * 2 * max, gx: px * 100, gy: py * 100, glare: 1 })
  }
  const onLeave = () => motion.set({ rx: 0, ry: 0, glare: 0 })
  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    },
    setMax(next) {
      max = next ?? 10
    },
    destroy() {
      motion.stop()
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}

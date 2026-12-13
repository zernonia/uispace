// Magnetic: whatever is inside leans toward a nearby pointer and springs back when it
// leaves. The content moves a little further than the frame, which reads as depth.
import { follow } from '../follow'

export interface MagneticOptions {
  /** 0–1: how far toward the pointer it leans. Default 0.35. */
  strength?: number
}

export interface Magnetic {
  getState(): Readonly<Record<string, never>>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setStrength(strength: number | undefined): void
  destroy(): void
}

const NONE: Readonly<Record<string, never>> = /* @__PURE__ */ Object.freeze({})

export function createMagnetic(options: MagneticOptions = {}): Magnetic {
  let strength = options.strength ?? 0.35
  let root: HTMLElement | undefined
  const motion = follow({ x: 0, y: 0 }, ({ x, y }) => {
    root?.style.setProperty('--magnetic-x', `${x.toFixed(2)}px`)
    root?.style.setProperty('--magnetic-y', `${y.toFixed(2)}px`)
  }, 110)
  const onMove = (e: PointerEvent) => {
    const r = root!.getBoundingClientRect()
    motion.set({ x: (e.clientX - (r.left + r.width / 2)) * strength, y: (e.clientY - (r.top + r.height / 2)) * strength })
  }
  const onLeave = () => motion.set({ x: 0, y: 0 })
  return {
    getState: () => NONE,
    subscribe: (_listener: () => void) => () => {},
    mount(el) {
      root = el
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    },
    setStrength(next) {
      strength = next ?? 0.35
    },
    destroy() {
      motion.stop()
      root?.removeEventListener('pointermove', onMove)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}

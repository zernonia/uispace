// Progress ring: a circular meter whose arc springs to the value (CSS transitions the
// stroke offset); the number in the middle counts along.
import { store } from '../store'
import { follow } from '../follow'

export interface ProgressRingState { value: number; max: number; label: string }

export function createProgressRing(options: { value: number; max?: number }) {
  let max = options.max ?? 100
  const clampV = (v: number) => Math.max(0, Math.min(max, v ?? 0))
  const s = store<ProgressRingState>({ value: clampV(options.value), max, label: `${Math.round((clampV(options.value) / max) * 100)}%` })
  let root: HTMLElement | undefined
  // The label follows the arc's spring, so the number and the ring arrive together.
  const shown = follow({ v: clampV(options.value) }, ({ v }) => {
    const label = `${Math.round((v / max) * 100)}%`
    if (label !== s.getState().label) s.set({ label })
  }, 140)
  const paint = () => root?.style.setProperty('--ring-progress', String(s.getState().value / max))
  return {
    ...s,
    mount(el: HTMLElement) {
      root = el
      paint()
    },
    setValue(v: number) {
      const value = clampV(v)
      if (value === s.getState().value) return
      s.set({ value })
      shown.set({ v: value })
      paint()
    },
    setMax(m: number | undefined) {
      max = m ?? 100
      s.set({ max })
      paint()
    },
    destroy: () => shown.stop(),
  }
}

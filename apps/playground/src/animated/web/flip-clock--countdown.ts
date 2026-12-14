// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlipClock, type FlipClockElement } from '@registry/web/flip-clock'

export function mount(root: HTMLElement) {
  defineFlipClock()

  const el = document.createElement('us-flip-clock') as FlipClockElement
  const apply = () => {
    el.to = Date.now() + 3600000
  }
  apply()


  root.append(el)
}

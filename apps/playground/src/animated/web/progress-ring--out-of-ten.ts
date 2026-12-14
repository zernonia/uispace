// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProgressRing, type ProgressRingElement } from '@registry/web/progress-ring'

export function mount(root: HTMLElement) {
  defineProgressRing()
  let value = 7
  const el = document.createElement('us-progress-ring') as ProgressRingElement
  const apply = () => {
    el.value = value
    el.max = 10
  }
  apply()


  root.append(el)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePointWave, type PointWaveElement } from '@registry-pro/web/point-wave'

export function mount(root: HTMLElement) {
  definePointWave()

  const el = document.createElement('us-point-wave') as PointWaveElement
  el.innerHTML = "<strong class=\"pro-label\">Drop a ripple</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}

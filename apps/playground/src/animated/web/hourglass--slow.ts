// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHourglass, type HourglassElement } from '@registry-pro/web/hourglass'

export function mount(root: HTMLElement) {
  defineHourglass()

  const el = document.createElement('uv-hourglass') as HourglassElement
  el.innerHTML = "<strong class=\"pro-label\">Flip time</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()

  root.append(el)
}

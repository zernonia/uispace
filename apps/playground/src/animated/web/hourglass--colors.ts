// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHourglass, type HourglassElement } from '@registry-pro/web/hourglass'

export function mount(root: HTMLElement) {
  defineHourglass()

  const el = document.createElement('us-hourglass') as HourglassElement
  el.innerHTML = "<strong class=\"pro-label\">Flip time</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

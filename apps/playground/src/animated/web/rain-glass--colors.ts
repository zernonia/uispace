// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRainGlass, type RainGlassElement } from '@registry-pro/web/rain-glass'

export function mount(root: HTMLElement) {
  defineRainGlass()

  const el = document.createElement('us-rain-glass') as RainGlassElement
  el.innerHTML = "<strong class=\"pro-label\">Wipe the glass</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

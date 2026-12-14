// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLightRibbons, type LightRibbonsElement } from '@registry-pro/web/light-ribbons'

export function mount(root: HTMLElement) {
  defineLightRibbons()

  const el = document.createElement('us-light-ribbons') as LightRibbonsElement
  el.innerHTML = "<strong class=\"pro-label\">Bend the light</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

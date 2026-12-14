// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLavaLamp, type LavaLampElement } from '@registry-pro/web/lava-lamp'

export function mount(root: HTMLElement) {
  defineLavaLamp()

  const el = document.createElement('us-lava-lamp') as LavaLampElement
  el.innerHTML = "<strong class=\"pro-label\">Warm it up</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

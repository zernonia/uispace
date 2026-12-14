// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDeskLamp, type DeskLampElement } from '@registry-pro/web/desk-lamp'

export function mount(root: HTMLElement) {
  defineDeskLamp()

  const el = document.createElement('us-desk-lamp') as DeskLampElement
  el.innerHTML = "<strong class=\"pro-label\">Point the lamp</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

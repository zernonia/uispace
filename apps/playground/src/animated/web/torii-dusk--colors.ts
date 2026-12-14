// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToriiDusk, type ToriiDuskElement } from '@registry-pro/web/torii-dusk'

export function mount(root: HTMLElement) {
  defineToriiDusk()

  const el = document.createElement('us-torii-dusk') as ToriiDuskElement
  el.innerHTML = "<strong class=\"pro-label\">Walk around the gate</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

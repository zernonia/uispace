// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToriiDusk, type ToriiDuskElement } from '@registry-pro/web/torii-dusk'

export function mount(root: HTMLElement) {
  defineToriiDusk()

  const el = document.createElement('us-torii-dusk') as ToriiDuskElement
  el.innerHTML = "<strong class=\"pro-label\">Walk around the gate</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

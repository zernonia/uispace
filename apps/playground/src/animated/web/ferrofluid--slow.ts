// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFerrofluid, type FerrofluidElement } from '@registry-pro/web/ferrofluid'

export function mount(root: HTMLElement) {
  defineFerrofluid()

  const el = document.createElement('us-ferrofluid') as FerrofluidElement
  el.innerHTML = "<strong class=\"pro-label\">Bring the magnet</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

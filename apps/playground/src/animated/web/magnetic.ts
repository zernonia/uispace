// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMagnetic, type MagneticElement } from '@registry/web/magnetic'

export function mount(root: HTMLElement) {
  defineMagnetic()

  const el = document.createElement('uv-magnetic') as MagneticElement
  el.innerHTML = "<button type=\"button\" data-slot=\"button\" data-variant=\"solid\">Hover near me</button>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}

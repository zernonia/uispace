// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePlasma, type PlasmaElement } from '@registry-pro/web/plasma'

export function mount(root: HTMLElement) {
  definePlasma()

  const el = document.createElement('us-plasma') as PlasmaElement
  el.innerHTML = "<strong class=\"pro-label\">Stir the plasma</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

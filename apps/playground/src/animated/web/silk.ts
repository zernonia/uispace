// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSilk, type SilkElement } from '@registry/web/silk'

export function mount(root: HTMLElement) {
  defineSilk()

  const el = document.createElement('us-silk') as SilkElement
  el.innerHTML = "<strong class=\"scene-label\">Touch the fabric</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineClothFlag, type ClothFlagElement } from '@registry-pro/web/cloth-flag'

export function mount(root: HTMLElement) {
  defineClothFlag()

  const el = document.createElement('us-cloth-flag') as ClothFlagElement
  el.innerHTML = "<strong class=\"pro-label\">Raise the wind</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}

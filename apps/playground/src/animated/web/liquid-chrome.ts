// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLiquidChrome, type LiquidChromeElement } from '@registry-pro/web/liquid-chrome'

export function mount(root: HTMLElement) {
  defineLiquidChrome()

  const el = document.createElement('us-liquid-chrome') as LiquidChromeElement
  el.innerHTML = "<strong class=\"pro-label\">Press the metal</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDitherGradient, type DitherGradientElement } from '@registry-pro/web/dither-gradient'

export function mount(root: HTMLElement) {
  defineDitherGradient()

  const el = document.createElement('us-dither-gradient') as DitherGradientElement
  el.innerHTML = "<strong class=\"pro-label\">Shine a light</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

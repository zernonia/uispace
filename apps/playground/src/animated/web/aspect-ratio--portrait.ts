// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAspectRatio, type AspectRatioElement } from '@registry/web/aspect-ratio'

export function mount(root: HTMLElement) {
  defineAspectRatio()
  let ratio = 3 / 4
  const el = document.createElement('us-aspect-ratio') as AspectRatioElement
  el.innerHTML = "<div class=\"ratio-demo\"></div>"
  const apply = () => {
    el.ratio = ratio
  }
  apply()


  root.append(el)
}

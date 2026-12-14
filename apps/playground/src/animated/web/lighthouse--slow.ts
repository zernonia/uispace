// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLighthouse, type LighthouseElement } from '@registry-pro/web/lighthouse'

export function mount(root: HTMLElement) {
  defineLighthouse()

  const el = document.createElement('us-lighthouse') as LighthouseElement
  el.innerHTML = "<strong class=\"pro-label\">Signal the ships</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

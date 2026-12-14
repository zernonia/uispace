// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInkSmoke, type InkSmokeElement } from '@registry-pro/web/ink-smoke'

export function mount(root: HTMLElement) {
  defineInkSmoke()

  const el = document.createElement('us-ink-smoke') as InkSmokeElement
  el.innerHTML = "<strong class=\"pro-label\">Stir the ink</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

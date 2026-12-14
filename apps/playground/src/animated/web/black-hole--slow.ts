// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBlackHole, type BlackHoleElement } from '@registry-pro/web/black-hole'

export function mount(root: HTMLElement) {
  defineBlackHole()

  const el = document.createElement('us-black-hole') as BlackHoleElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to feed it</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

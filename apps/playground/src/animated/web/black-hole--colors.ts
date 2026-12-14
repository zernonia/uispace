// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBlackHole, type BlackHoleElement } from '@registry-pro/web/black-hole'

export function mount(root: HTMLElement) {
  defineBlackHole()

  const el = document.createElement('us-black-hole') as BlackHoleElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to feed it</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

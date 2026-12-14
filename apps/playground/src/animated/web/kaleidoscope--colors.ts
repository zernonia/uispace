// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKaleidoscope, type KaleidoscopeElement } from '@registry-pro/web/kaleidoscope'

export function mount(root: HTMLElement) {
  defineKaleidoscope()

  const el = document.createElement('us-kaleidoscope') as KaleidoscopeElement
  el.innerHTML = "<strong class=\"pro-label\">Hold for more</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

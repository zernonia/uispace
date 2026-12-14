// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCodeRain, type CodeRainElement } from '@registry-pro/web/code-rain'

export function mount(root: HTMLElement) {
  defineCodeRain()

  const el = document.createElement('us-code-rain') as CodeRainElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to flood</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

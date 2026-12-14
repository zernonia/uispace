// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHorizonSun, type HorizonSunElement } from '@registry-pro/web/horizon-sun'

export function mount(root: HTMLElement) {
  defineHorizonSun()

  const el = document.createElement('us-horizon-sun') as HorizonSunElement
  el.innerHTML = "<strong class=\"pro-label\">Chase the sunset</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

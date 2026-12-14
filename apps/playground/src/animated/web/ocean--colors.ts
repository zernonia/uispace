// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOcean, type OceanElement } from '@registry-pro/web/ocean'

export function mount(root: HTMLElement) {
  defineOcean()

  const el = document.createElement('us-ocean') as OceanElement
  el.innerHTML = "<strong class=\"pro-label\">Hold for a storm</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

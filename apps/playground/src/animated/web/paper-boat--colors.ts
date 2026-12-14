// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePaperBoat, type PaperBoatElement } from '@registry-pro/web/paper-boat'

export function mount(root: HTMLElement) {
  definePaperBoat()

  const el = document.createElement('us-paper-boat') as PaperBoatElement
  el.innerHTML = "<strong class=\"pro-label\">Make it rain</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

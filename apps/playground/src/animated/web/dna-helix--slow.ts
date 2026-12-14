// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDnaHelix, type DnaHelixElement } from '@registry-pro/web/dna-helix'

export function mount(root: HTMLElement) {
  defineDnaHelix()

  const el = document.createElement('us-dna-helix') as DnaHelixElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to unwind</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

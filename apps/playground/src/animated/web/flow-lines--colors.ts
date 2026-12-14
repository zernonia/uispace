// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlowLines, type FlowLinesElement } from '@registry/web/flow-lines'

export function mount(root: HTMLElement) {
  defineFlowLines()

  const el = document.createElement('us-flow-lines') as FlowLinesElement
  el.innerHTML = "<strong class=\"scene-label\">Stir the current</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}

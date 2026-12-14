// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlowLines, type FlowLinesElement } from '@registry/web/flow-lines'

export function mount(root: HTMLElement) {
  defineFlowLines()

  const el = document.createElement('us-flow-lines') as FlowLinesElement
  el.innerHTML = "<strong class=\"scene-label\">Stir the current</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}

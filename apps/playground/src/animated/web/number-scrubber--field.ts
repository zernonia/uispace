// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNumberScrubber, type NumberScrubberElement } from '@registry/web/number-scrubber'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineNumberScrubber()
  let turn = 18
  const el = document.createElement('us-number-scrubber') as NumberScrubberElement
  el.innerHTML = "<div class=\"glow-box\"><i></i></div>"
  const apply = () => {
    el.value = turn
    el.min = 0
    el.max = 42
    el.label = 'Corners'
    el.unit = 'px'
  }
  apply()

  el.addEventListener('commit', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.value}px`)
  })
  root.append(el)
}

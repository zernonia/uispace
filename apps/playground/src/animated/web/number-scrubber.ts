// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNumberScrubber, type NumberScrubberElement } from '@registry/web/number-scrubber'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineNumberScrubber()
  let turn = -6
  const el = document.createElement('us-number-scrubber') as NumberScrubberElement
  el.innerHTML = "<div class=\"straighten\" role=\"img\" aria-label=\"A lighthouse coast, being straightened\"><i></i></div>"
  const apply = () => {
    el.value = turn
    el.min = -45
    el.max = 45
    el.label = 'Straighten'
    el.unit = '°'
    el.ruler = true
  }
  apply()

  el.addEventListener('commit', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.value}°`)
  })
  root.append(el)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSplitFlap, type SplitFlapElement } from '@registry/web/split-flap'
import { boards } from '../items'

export function mount(root: HTMLElement) {
  defineSplitFlap()
  let at = 0
  const el = document.createElement('us-split-flap') as SplitFlapElement
  const apply = () => {
    el.lines = boards[at]
    el.label = 'Departures'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next departures"
  b0.addEventListener('click', () => {
    at = at === 0 ? 1 : 0
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

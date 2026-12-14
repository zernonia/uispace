// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProgressRing, type ProgressRingElement } from '@registry/web/progress-ring'

export function mount(root: HTMLElement) {
  defineProgressRing()
  let value = 42
  const el = document.createElement('us-progress-ring') as ProgressRingElement
  const apply = () => {
    el.value = value
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Shuffle"
  b0.addEventListener('click', () => {
    value = Math.round(Math.random() * 100)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

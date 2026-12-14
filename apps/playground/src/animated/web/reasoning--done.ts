// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineReasoning, type ReasoningElement } from '@registry/web/reasoning'
import { thought } from '../items'

export function mount(root: HTMLElement) {
  defineReasoning()
  let streaming = false
  const el = document.createElement('us-reasoning') as ReasoningElement
  const apply = () => {
    el.text = thought
    el.streaming = streaming
    el.duration = 4
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Toggle streaming"
  b0.addEventListener('click', () => {
    streaming = !streaming
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTextReveal, type TextRevealElement } from '@registry/web/text-reveal'
import { lines, nextLine } from '../items'

export function mount(root: HTMLElement) {
  defineTextReveal()
  let line = lines[0]
  const el = document.createElement('uv-text-reveal') as TextRevealElement
  const apply = () => {
    el.text = line
    el.by = 'letter'
  }
  apply()

  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next line"
  b0.addEventListener('click', () => {
    line = nextLine(line)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScrambleText, type ScrambleTextElement } from '@registry/web/scramble-text'
import { lines, nextLine } from '../items'

export function mount(root: HTMLElement) {
  defineScrambleText()
  let line = lines[1]
  const el = document.createElement('us-scramble-text') as ScrambleTextElement
  const apply = () => {
    el.text = line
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

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineButtonGroup, type ButtonGroupElement } from '@registry/web/button-group'

export function mount(root: HTMLElement) {
  defineButtonGroup()
  let orientation = 'horizontal'
  const el = document.createElement('us-button-group') as ButtonGroupElement
  el.innerHTML = "<div class=\"group-demo\"><button data-slot=\"button\" data-variant=\"outline\" type=\"button\">Archive</button><button data-slot=\"button\" data-variant=\"outline\" type=\"button\">Report</button><button data-slot=\"button\" data-variant=\"outline\" type=\"button\">Snooze</button></div>"
  const apply = () => {
    el.orientation = orientation
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Flip"
  b0.addEventListener('click', () => {
    orientation = orientation === 'horizontal' ? 'vertical' : 'horizontal'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

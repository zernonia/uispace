// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAspectRatio, type AspectRatioElement } from '@registry/web/aspect-ratio'

export function mount(root: HTMLElement) {
  defineAspectRatio()
  let ratio = 16 / 9
  const el = document.createElement('uv-aspect-ratio') as AspectRatioElement
  el.innerHTML = "<div class=\"ratio-demo\">16 : 9</div>"
  const apply = () => {
    el.ratio = ratio
  }
  apply()

  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Square"
  b0.addEventListener('click', () => {
    ratio = 1
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Wide"
  b1.addEventListener('click', () => {
    ratio = 16 / 9
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSpinner, type SpinnerElement } from '@registry/web/spinner'

export function mount(root: HTMLElement) {
  defineSpinner()
  let size = 'md'
  const el = document.createElement('uv-spinner') as SpinnerElement
  const apply = () => {
    el.size = size
  }
  apply()

  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Size"
  b0.addEventListener('click', () => {
    size = size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStatus, type StatusElement } from '@registry/web/status'
import { cycle, statuses } from '../items'

export function mount(root: HTMLElement) {
  defineStatus()
  let status = 'online'
  const el = document.createElement('uv-status') as StatusElement
  const apply = () => {
    el.status = status
  }
  apply()

  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next state"
  b0.addEventListener('click', () => {
    status = cycle(statuses, status)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVirtualList, type VirtualListElement } from '@registry/web/virtual-list'
import { harbourLog } from '../items'

export function mount(root: HTMLElement) {
  defineVirtualList()
  let place = ''
  const el = document.createElement('us-virtual-list') as VirtualListElement
  const apply = () => {
    el.items = harbourLog
    el.show = place
    el.label = 'Harbour log, ten thousand entries'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "First"
  b0.addEventListener('click', () => {
    place = 'log-0'
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Entry 5,000"
  b1.addEventListener('click', () => {
    place = 'log-4999'
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Last"
  b2.addEventListener('click', () => {
    place = 'log-9999'
    apply()
  })
  row.append(b2)
  stack.append(el, row)
  root.append(stack)
}

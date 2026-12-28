// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVirtualList, type VirtualListElement } from '@registry/web/virtual-list'
import { harbourLog, deckChat, oneMore } from '../items'

export function mount(root: HTMLElement) {
  defineVirtualList()
  let said = deckChat
  const el = document.createElement('us-virtual-list') as VirtualListElement
  const apply = () => {
    el.items = said
    el.label = 'Deck radio'
    el.follow = true
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "New message"
  b0.addEventListener('click', () => {
    said = oneMore(said)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

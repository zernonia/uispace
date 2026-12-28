// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMasonry, type MasonryElement } from '@registry/web/masonry'
import { tripWall, shuffled, wallOf, guestbook, bookOrder } from '../items'

export function mount(root: HTMLElement) {
  defineMasonry()
  let pack = 'level'
  const el = document.createElement('us-masonry') as MasonryElement
  const apply = () => {
    el.items = guestbook
    el.columnWidth = 180
    el.maxColumns = 3
    el.gap = 12
    el.label = 'Guestbook'
    el.pack = pack
  }
  apply()
  el.renderItem = (item: any) => {
    const node = document.createElement('div')
    node.style.display = 'contents'
    node.innerHTML = `<blockquote class="wall-quote"><p>${item.text}</p><cite>${item.meta}</cite></blockquote>`
    return node
  }

  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Level or in order"
  b0.addEventListener('click', () => {
    pack = bookOrder(pack)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}

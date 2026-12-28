// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMasonry, type MasonryElement } from '@registry/web/masonry'
import { tripWall, shuffled, wallOf } from '../items'

export function mount(root: HTMLElement) {
  defineMasonry()
  let wall = tripWall
  const el = document.createElement('us-masonry') as MasonryElement
  const apply = () => {
    el.items = wall
    el.columnWidth = 150
    el.maxColumns = 4
    el.gap = 14
    el.label = 'Ten days, saved'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Shuffle"
  b0.addEventListener('click', () => {
    wall = shuffled(wall)
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Photos"
  b1.addEventListener('click', () => {
    wall = wallOf('photos')
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Notes"
  b2.addEventListener('click', () => {
    wall = wallOf('notes')
    apply()
  })
  row.append(b2)
  const b3 = document.createElement('button')
  b3.type = 'button'
  b3.textContent = "Everything"
  b3.addEventListener('click', () => {
    wall = tripWall
    apply()
  })
  row.append(b3)
  stack.append(el, row)
  root.append(stack)
}

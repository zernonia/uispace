// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFallingTags, type FallingTagsElement } from '@registry/web/falling-tags'
import { log } from '../../components/web/log'
import { weekendTags, moreTags } from '../items'

export function mount(root: HTMLElement) {
  defineFallingTags()
  let tags = weekendTags
  const el = document.createElement('us-falling-tags') as FallingTagsElement
  const apply = () => {
    el.items = tags
    el.label = 'A good weekend'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.item.label}, noted`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Add a few"
  b0.addEventListener('click', () => {
    tags = moreTags(tags)
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Start again"
  b1.addEventListener('click', () => {
    tags = moreTags([])
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  root.append(stack)
}

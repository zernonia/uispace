// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFallingTags, type FallingTagsElement } from '@registry/web/falling-tags'
import { log } from '../../components/web/log'
import { weekendTags, moreTags, crewTags } from '../items'

export function mount(root: HTMLElement) {
  defineFallingTags()

  const el = document.createElement('us-falling-tags') as FallingTagsElement
  const apply = () => {
    el.items = crewTags
    el.label = 'The crew'
    el.gravity = 0.18
    el.bounce = 0.62
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.item.label}, noted`)
  })
  root.append(el)
}

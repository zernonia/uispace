// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSortableList, type SortableListElement } from '@registry/web/sortable-list'
import { log } from '../../components/web/log'
import { tracksList } from '../items'

export function mount(root: HTMLElement) {
  defineSortableList()

  const el = document.createElement('us-sortable-list') as SortableListElement
  const apply = () => {
    el.items = tracksList.slice(0, 3)
  }
  apply()

  el.addEventListener('reorder', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Moved ${e.item.label} to ${e.to + 1}`)
  })
  root.append(el)
}

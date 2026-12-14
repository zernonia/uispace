// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePinList, type PinListElement } from '@registry/web/pin-list'
import { log } from '../../components/web/log'
import { pinItems, pinItemsUnpinned } from '../items'

export function mount(root: HTMLElement) {
  definePinList()

  const el = document.createElement('us-pin-list') as PinListElement
  const apply = () => {
    el.items = pinItemsUnpinned
  }
  apply()

  el.addEventListener('pinchange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`)
  })
  root.append(el)
}

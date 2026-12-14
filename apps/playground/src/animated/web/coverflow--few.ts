// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCoverflow, type CoverflowElement } from '@registry/web/coverflow'
import { log } from '../../components/web/log'
import { covers } from '../items'

export function mount(root: HTMLElement) {
  defineCoverflow()

  const el = document.createElement('us-coverflow') as CoverflowElement
  const apply = () => {
    el.items = covers.slice(0, 3)
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Now showing ${e.item.title}`)
  })
  root.append(el)
}

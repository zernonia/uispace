// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProductGrid, type ProductGridElement } from '@registry/web/product-grid'
import { log } from '../../components/web/log'
import { shopItems } from '../items'

export function mount(root: HTMLElement) {
  defineProductGrid()

  const el = document.createElement('us-product-grid') as ProductGridElement
  const apply = () => {
    el.heading = 'New this season'
    el.subheading = 'Made for long days outside.'
    el.items = shopItems
  }
  apply()

  el.addEventListener('add', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Added ${e.id}`)
  })
  root.append(el)
}

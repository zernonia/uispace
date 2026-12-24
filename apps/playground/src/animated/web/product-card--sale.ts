// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProductCard, type ProductCardElement } from '@registry/web/product-card'
import { log } from '../../components/web/log'
import { shoeColors } from '../items'

export function mount(root: HTMLElement) {
  defineProductCard()

  const el = document.createElement('us-product-card') as ProductCardElement
  const apply = () => {
    el.name = 'Trail Runner 2'
    el.price = 96
    el.compareAt = 128
    el.colors = shoeColors
    el.rating = 4.7
    el.reviews = 312
    el.badge = 'Sale'
  }
  apply()

  el.addEventListener('add', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Added ${e.color}, size ${e.size}`)
  })
  root.append(el)
}

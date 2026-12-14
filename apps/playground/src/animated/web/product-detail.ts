// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProductDetail, type ProductDetailElement } from '@registry/web/product-detail'
import { log } from '../../components/web/log'
import { productShades, productInfo } from '../items'

export function mount(root: HTMLElement) {
  defineProductDetail()

  const el = document.createElement('us-product-detail') as ProductDetailElement
  const apply = () => {
    el.name = 'Trail Runner 2'
    el.price = 128
    el.compareAt = 160
    el.description = 'A light, springy trail shoe with a grippy sole and a knit upper that breathes on long climbs.'
    el.colors = productShades
    el.sizes = ['7', '8', '9', '10', '11', '12']
    el.details = productInfo
    el.rating = 4.7
    el.reviews = 312
  }
  apply()

  el.addEventListener('add', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Added ${e.qty} × ${e.color} ${e.size}`)
  })
  root.append(el)
}

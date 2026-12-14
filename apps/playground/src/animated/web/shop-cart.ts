// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineShopCart, type ShopCartElement } from '@registry/web/shop-cart'
import { log } from '../../components/web/log'
import { shoeColors, cart } from '../items'

export function mount(root: HTMLElement) {
  defineShopCart()

  const el = document.createElement('us-shop-cart') as ShopCartElement
  const apply = () => {
    el.heading = 'Shop'
    el.subheading = 'Pick a colour and size, add it, check out.'
    el.name = 'Trail Runner 2'
    el.price = 128
    el.compareAt = 160
    el.colors = shoeColors
    el.sizes = ['7', '8', '9', '10', '11']
    el.rating = 4.7
    el.reviews = 312
    el.badge = 'New'
    el.lines = cart.slice(1)
  }
  apply()

  el.addEventListener('add', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Added ${e.color}, size ${e.size}`)
  })
  el.addEventListener('checkout', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Checkout ${e.total}`)
  })
  root.append(el)
}

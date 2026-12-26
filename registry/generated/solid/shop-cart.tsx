// Generated from registry/shop-cart/shop-cart.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createShopCart, type ProductColor, type OrderLine } from '@uispace/core/blocks/shop-cart'
import { ProductCard } from './product-card'
import { OrderSummary } from './order-summary'

export interface ShopCartProps {
  heading?: string
  subheading?: string
  name: string
  price: number
  compareAt?: number
  colors: ProductColor[]
  sizes?: string[]
  rating?: number
  reviews?: number
  badge?: string
  lines?: OrderLine[]
  freeOver?: number
  onAdd?: (event: { color: string; size: string }) => void
  onCheckout?: (event: { total: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ShopCart(props: ShopCartProps) {
  const controller = createShopCart({
    heading: props.heading,
    subheading: props.subheading,
    name: props.name,
    price: props.price,
    compareAt: props.compareAt,
    colors: props.colors,
    sizes: props.sizes,
    rating: props.rating,
    reviews: props.reviews,
    badge: props.badge,
    lines: props.lines,
    freeOver: props.freeOver,
    onAdd: (event) => props.onAdd?.(event),
    onCheckout: (event) => props.onCheckout?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.price, (value) => controller.setPrice(value))
  createEffect(() => props.compareAt, (value) => controller.setCompareAt(value))
  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.sizes, (value) => controller.setSizes(value))
  createEffect(() => props.rating, (value) => controller.setRating(value))
  createEffect(() => props.reviews, (value) => controller.setReviews(value))
  createEffect(() => props.badge, (value) => controller.setBadge(value))
  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.freeOver, (value) => controller.setFreeOver(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shop-cart', controller: controller, agent: {'actions':{'add':'Put the product in the cart: pass the colour and the size.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="shop-cart" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="shop-cart-grid">
        <ProductCard name={state().name} price={state().price} compareAt={state().compareAt} colors={state().colors} sizes={state().sizes} rating={state().rating} reviews={state().reviews} badge={state().badge} onAdd={($event) => controller.add($event.color, $event.size)} />
        <OrderSummary lines={state().lines} freeOver={state().freeOver} onCheckout={($event) => controller.checkout($event.total)} />
      </div>
    </section>
  )
}

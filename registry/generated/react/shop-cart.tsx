'use client'
// Generated from registry/shop-cart/shop-cart.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function ShopCart(props: ShopCartProps) {
  const [controller] = useState(() => createShopCart({ heading: props.heading, subheading: props.subheading, name: props.name, price: props.price, compareAt: props.compareAt, colors: props.colors, sizes: props.sizes, rating: props.rating, reviews: props.reviews, badge: props.badge, lines: props.lines, freeOver: props.freeOver }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd, onCheckout: props.onCheckout })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setPrice(props.price), [controller, props.price])
  useEffect(() => controller.setCompareAt(props.compareAt), [controller, props.compareAt])
  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSizes(props.sizes), [controller, props.sizes])
  useEffect(() => controller.setRating(props.rating), [controller, props.rating])
  useEffect(() => controller.setReviews(props.reviews), [controller, props.reviews])
  useEffect(() => controller.setBadge(props.badge), [controller, props.badge])
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setFreeOver(props.freeOver), [controller, props.freeOver])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'shop-cart', controller: controller, agent: {'actions':{'add':'Put the product in the cart: pass the colour and the size.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="shop-cart" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="shop-cart-grid">
        <ProductCard name={state.name} price={state.price} compareAt={state.compareAt} colors={state.colors} sizes={state.sizes} rating={state.rating} reviews={state.reviews} badge={state.badge} onAdd={($event) => controller.add($event.color, $event.size)} />
        <OrderSummary lines={state.lines} freeOver={state.freeOver} onCheckout={($event) => controller.checkout($event.total)} />
      </div>
    </section>
  )
}

// Generated from registry/shop-cart/shop-cart.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.
// <us-shop-cart>: set `heading`, `subheading`, `name`, `price`, `compareAt`, `colors`, `sizes`, `rating`, `reviews`, `badge`, `lines`, `freeOver` as properties, listen for "add", "checkout" (the event's detail).
import { createShopCart, type ProductColor, type OrderLine } from '@uispace/core/blocks/shop-cart'
import { attr, text, toggle } from '@uispace/web/render'
import { defineProductCard } from './product-card'
import { defineOrderSummary } from './order-summary'

export class ShopCartElement extends HTMLElement {

  #controller = createShopCart({
    heading: undefined,
    subheading: undefined,
    name: undefined as unknown as string,
    price: undefined as unknown as number,
    compareAt: undefined,
    colors: [] as ProductColor[],
    sizes: undefined,
    rating: undefined,
    reviews: undefined,
    badge: undefined,
    lines: undefined,
    freeOver: undefined,
    onAdd: (detail) => this.dispatchEvent(new CustomEvent('add', { detail })),
    onCheckout: (detail) => this.dispatchEvent(new CustomEvent('checkout', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #name: string = undefined as unknown as string
  get name(): string { return this.#name }
  set name(value: string) {
    this.#name = value
    this.#controller.setName(value)
  }

  #price: number = undefined as unknown as number
  get price(): number { return this.#price }
  set price(value: number) {
    this.#price = value
    this.#controller.setPrice(value)
  }

  #compareAt?: number
  get compareAt(): number | undefined { return this.#compareAt }
  set compareAt(value: number | undefined) {
    this.#compareAt = value
    this.#controller.setCompareAt(value)
  }

  #colors: ProductColor[] = [] as ProductColor[]
  get colors(): ProductColor[] { return this.#colors }
  set colors(value: ProductColor[]) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  #sizes?: string[]
  get sizes(): string[] | undefined { return this.#sizes }
  set sizes(value: string[] | undefined) {
    this.#sizes = value
    this.#controller.setSizes(value)
  }

  #rating?: number
  get rating(): number | undefined { return this.#rating }
  set rating(value: number | undefined) {
    this.#rating = value
    this.#controller.setRating(value)
  }

  #reviews?: number
  get reviews(): number | undefined { return this.#reviews }
  set reviews(value: number | undefined) {
    this.#reviews = value
    this.#controller.setReviews(value)
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge }
  set badge(value: string | undefined) {
    this.#badge = value
    this.#controller.setBadge(value)
  }

  #lines?: OrderLine[]
  get lines(): OrderLine[] | undefined { return this.#lines }
  set lines(value: OrderLine[] | undefined) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #freeOver?: number
  get freeOver(): number | undefined { return this.#freeOver }
  set freeOver(value: number | undefined) {
    this.#freeOver = value
    this.#controller.setFreeOver(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineProductCard()
    defineOrderSummary()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "shop-cart")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "shop-cart-grid")
    const n8 = document.createElement('us-product-card') as any
    n8.addEventListener('add', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.add($event.color, $event.size) })
    n7.append(n8)
    const n9 = document.createElement('us-order-summary') as any
    n9.addEventListener('checkout', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.checkout($event.total) })
    n7.append(n9)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.name !== (state.name)) n8.name = state.name
      if (n8.price !== (state.price)) n8.price = state.price
      if (n8.compareAt !== (state.compareAt)) n8.compareAt = state.compareAt
      if (n8.colors !== (state.colors)) n8.colors = state.colors
      if (n8.sizes !== (state.sizes)) n8.sizes = state.sizes
      if (n8.rating !== (state.rating)) n8.rating = state.rating
      if (n8.reviews !== (state.reviews)) n8.reviews = state.reviews
      if (n8.badge !== (state.badge)) n8.badge = state.badge
      if (n9.lines !== (state.lines)) n9.lines = state.lines
      if (n9.freeOver !== (state.freeOver)) n9.freeOver = state.freeOver
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'shop-cart', controller: controller, agent: {'actions':{'add':'Put the product in the cart: pass the colour and the size.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineShopCart(tag = 'us-shop-cart') {
  if (!customElements.get(tag)) customElements.define(tag, ShopCartElement)
}

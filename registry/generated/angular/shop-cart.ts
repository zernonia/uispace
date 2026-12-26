// Generated from registry/shop-cart/shop-cart.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card beside the cart: Add to cart puts the chosen colour and size in the order summary.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createShopCart, type ProductColor, type OrderLine } from '@uispace/core/blocks/shop-cart'
import { ProductCard } from './product-card'
import { OrderSummary } from './order-summary'

@Component({
  selector: 'us-shop-cart',
  imports: [ProductCard, OrderSummary],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="shop-cart" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="shop-cart-grid">
        <us-product-card [name]="state().name" [price]="state().price" [compareAt]="state().compareAt" [colors]="state().colors" [sizes]="state().sizes" [rating]="state().rating" [reviews]="state().reviews" [badge]="state().badge" (add)="controller.add($event.color, $event.size)"></us-product-card>
        <us-order-summary [lines]="state().lines" [freeOver]="state().freeOver" (checkout)="controller.checkout($event.total)"></us-order-summary>
      </div>
    </section>
  `,
})
export class ShopCart {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly name = input.required<string>()
  readonly price = input.required<number>()
  readonly compareAt = input<number>()
  readonly colors = input.required<ProductColor[]>()
  readonly sizes = input<string[]>()
  readonly rating = input<number>()
  readonly reviews = input<number>()
  readonly badge = input<string>()
  readonly lines = input<OrderLine[]>()
  readonly freeOver = input<number>()
  readonly add = output<{ color: string; size: string }>()
  readonly checkout = output<{ total: number }>()
  /** The class on <us-shop-cart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createShopCart({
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
    onAdd: (event) => this.add.emit(event),
    onCheckout: (event) => this.checkout.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setPrice(this.price()))
    effect(() => this.controller.setCompareAt(this.compareAt()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSizes(this.sizes()))
    effect(() => this.controller.setRating(this.rating()))
    effect(() => this.controller.setReviews(this.reviews()))
    effect(() => this.controller.setBadge(this.badge()))
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setFreeOver(this.freeOver()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="shop-cart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'shop-cart', controller: this.controller, agent: {'actions':{'add':'Put the product in the cart: pass the colour and the size.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

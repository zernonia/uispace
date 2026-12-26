// Generated from registry/product-card/product-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A product card: choosing a colour slides the picture to it, sizes are chips, the heart pops when saved, and Add to cart turns into a tick.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createProductCard, type ProductColor } from '@uispace/core/product-card'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-product-card',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <article data-slot="product-card" data-us [attr.class]="hostClass()" [style.--hue]="state().hue">
      <div data-slot="product-card-media">
        <div data-slot="product-card-strip" aria-hidden="true" [style.--shift]="state().shift">
          @for (c of state().colors; track c.id) {
            <span data-slot="product-card-shot" [style.--hue]="c.hue">
              @if (c.image) {
                <img data-slot="product-card-image" alt draggable="false" decoding="async" [attr.src]="c.image" />
              }
              <i></i>
            </span>
          }
        </div>
        @if (state().badge) {
          <span data-slot="product-card-badge">{{ state().badge }}</span>
        }
        <button type="button" data-slot="product-card-save" [attr.aria-label]="state().saveLabel" [attr.aria-pressed]="state().saved ? 'true' : 'false'" (click)="controller.save()"></button>
      </div>
      <div data-slot="product-card-body">
        <div data-slot="product-card-title">
          <h3>{{ state().name }}</h3>
          @if (state().rating) {
            <small>{{ state().rating }} {{ state().reviews }}</small>
          }
        </div>
        <p data-slot="product-card-price">
          <b>{{ state().price }}</b>
          @if (state().was) {
            <s>{{ state().was }}</s>
            <em>{{ state().off }}</em>
          }
        </p>
        <div uiRadioGroup [value]="state().colorPick" data-part="product-card-colors" data-variant="swatches" aria-label="Colour" (valueChange)="controller.pickColor($any($event))">
          @for (c of state().colors; track c.id) {
            <button uiRadio [value]="c.v" [attr.aria-label]="c.name" [style.--hue]="c.hue"></button>
          }
          <small>{{ state().colorName }}</small>
        </div>
        @if (state().hasSizes) {
          <div uiRadioGroup [value]="state().sizePick" data-part="product-card-sizes" data-variant="tiles" aria-label="Size" [attr.data-warn]="state().warn ? '' : undefined" (valueChange)="controller.pickSize($any($event))">
            @for (s of state().sizes; track s.id) {
              <button uiRadio [value]="s.id">{{ s.label }}</button>
            }
          </div>
        }
        <button type="button" data-slot="product-card-add" [attr.data-added]="state().added ? '' : undefined" [attr.data-warn]="state().warn ? '' : undefined" (click)="controller.add()"><span aria-live="polite">{{ state().addLabel }}</span></button>
      </div>
    </article>
  `,
})
export class ProductCard {
  readonly name = input.required<string>()
  readonly price = input.required<number>()
  readonly compareAt = input<number>()
  readonly currency = input<string>()
  readonly colors = input.required<ProductColor[]>()
  readonly sizes = input<string[]>()
  readonly rating = input<number>()
  readonly reviews = input<number>()
  readonly badge = input<string>()
  readonly add = output<{ color: string; size: string }>()
  /** The class on <us-product-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createProductCard({
    name: undefined as unknown as string,
    price: undefined as unknown as number,
    compareAt: undefined,
    currency: undefined,
    colors: [] as ProductColor[],
    sizes: undefined,
    rating: undefined,
    reviews: undefined,
    badge: undefined,
    onAdd: (event) => this.add.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setPrice(this.price()))
    effect(() => this.controller.setCompareAt(this.compareAt()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSizes(this.sizes()))
    effect(() => this.controller.setRating(this.rating()))
    effect(() => this.controller.setReviews(this.reviews()))
    effect(() => this.controller.setBadge(this.badge()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="product-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'product-card', controller: this.controller, agent: {'actions':{'pickColor':'Choose a colour by its index.','pickSize':'Choose a size: pass it as on the chip.','save':'Save the product, or take it off the saved list.','add':'Add the product to the cart as chosen.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/product-detail/product-detail.spec.mjs: edit the spec, then run `pnpm generate`.
// A product page: thumbnails slide the gallery, colours retint it, sizes are required, and Add to bag sends a dot flying to the bag count.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createProductDetail, type ProductInfo, type ProductShade } from '@uispace/core/blocks/product-detail'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-product-detail',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="product-detail" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()" [style.--hue]="state().hue">
      <div data-slot="product-detail-gallery">
        <div data-slot="product-detail-stage" role="group" aria-roledescription="carousel" aria-label="Product photos">
          <div data-slot="product-detail-strip" [style.--shift]="state().shift">
            @for (s of state().shots; track s.id) {
              <div data-slot="product-detail-shot" [attr.data-view]="s.s" [attr.aria-hidden]="s.on ? undefined : 'true'">
                @if (s.image) {
                  <img data-slot="product-detail-image" alt draggable="false" decoding="async" [attr.src]="s.image" />
                }
                <i aria-hidden="true"></i>
              </div>
            }
          </div>
        </div>
        <div data-slot="product-detail-thumbs">
          @for (s of state().shots; track s.id) {
            <button type="button" [attr.data-view]="s.s" [attr.aria-current]="s.on ? 'true' : undefined" [attr.aria-label]="s.label" (click)="controller.shot(s.i)">
              @if (s.image) {
                <img data-slot="product-detail-image" alt draggable="false" decoding="async" [attr.src]="s.image" />
              }
              <i aria-hidden="true"></i>
            </button>
          }
        </div>
      </div>
      <div data-slot="product-detail-info">
        <div data-slot="product-detail-top">
          @if (state().rating) {
            <p data-slot="product-detail-rating">
              <span aria-hidden="true" [style.--fill]="state().stars"></span>
              {{ state().rating }}
            </p>
          }
          <span data-slot="product-detail-bag" aria-live="polite" [attr.data-full]="state().hasBag ? '' : undefined">
            <i aria-hidden="true"></i>
            <b>{{ state().bag }}</b>
            <span data-slot="sr-only"> in bag</span>
          </span>
        </div>
        <h2>{{ state().name }}</h2>
        <p data-slot="product-detail-price">
          <b>{{ state().price }}</b>
          @if (state().compare) {
            <s>{{ state().compare }}</s>
          }
        </p>
        <p data-slot="product-detail-text">{{ state().description }}</p>
        <div data-slot="product-detail-pick">
          <span>Colour <b>{{ state().colorName }}</b></span>
          <div uiRadioGroup [value]="state().colorPick" data-part="product-detail-colors" data-variant="swatches" aria-label="Colour" (valueChange)="controller.color($any($event))">
            @for (c of state().colors; track c.name) {
              <button uiRadio [value]="c.v" [attr.aria-label]="c.label" [style.--c]="c.hue"></button>
            }
          </div>
        </div>
        <div data-slot="product-detail-pick">
          <span>
            Size
            @if (state().warn) {
              <em role="alert"> · choose a size</em>
            }
          </span>
          <div uiRadioGroup [value]="state().sizePick" data-part="product-detail-sizes" data-variant="tiles" aria-label="Size" [attr.data-warn]="state().warn ? '' : undefined" (valueChange)="controller.size($any($event))">
            @for (s of state().sizes; track s.id) {
              <button uiRadio [value]="s.s">{{ s.s }}</button>
            }
          </div>
        </div>
        <div data-slot="product-detail-buy">
          <div data-slot="product-detail-qty">
            <button type="button" aria-label="Fewer" [disabled]="state().fewest" (click)="controller.qty(-1)">−</button>
            <output aria-label="Quantity">{{ state().qty }}</output>
            <button type="button" aria-label="More" (click)="controller.qty(1)">+</button>
          </div>
          <button type="button" data-slot="product-detail-add" (click)="controller.add()">Add to bag</button>
        </div>
        <div data-slot="product-detail-details">
          @for (d of state().details; track d.id) {
            <div [attr.data-open]="d.open ? '' : undefined">
              <button type="button" [attr.aria-expanded]="d.open ? 'true' : 'false'" (click)="controller.detail(d.id)">{{ d.title }}<i aria-hidden="true"></i></button>
              <div data-slot="product-detail-more"><p>{{ d.text }}</p></div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProductDetail {
  readonly name = input.required<string>()
  readonly price = input.required<number>()
  readonly compareAt = input<number>()
  readonly currency = input<string>()
  readonly description = input.required<string>()
  readonly colors = input.required<ProductShade[]>()
  readonly sizes = input.required<string[]>()
  readonly details = input<ProductInfo[]>()
  readonly rating = input<number>()
  readonly reviews = input<number>()
  readonly add = output<{ color: string; size: string; qty: number }>()
  /** The class on <us-product-detail>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createProductDetail({
    name: undefined as unknown as string,
    price: undefined as unknown as number,
    compareAt: undefined,
    currency: undefined,
    description: undefined as unknown as string,
    colors: [] as ProductShade[],
    sizes: [] as string[],
    details: undefined,
    rating: undefined,
    reviews: undefined,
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
    effect(() => this.controller.setDescription(this.description()))
    effect(() => this.controller.setColors(this.colors()))
    effect(() => this.controller.setSizes(this.sizes()))
    effect(() => this.controller.setDetails(this.details()))
    effect(() => this.controller.setRating(this.rating()))
    effect(() => this.controller.setReviews(this.reviews()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="product-detail"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'product-detail', controller: this.controller, agent: {'actions':{'shot':'Show one picture by its index.','color':'Choose a colour by its index.','size':'Choose a size: pass it as on the chip.','qty':'Change the quantity: pass 1 to add one, -1 to take one off.','detail':'Open or close a details section: pass its id.','add':'Add to the bag as chosen. A size must be chosen first.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

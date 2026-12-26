// Generated from registry/product-grid/product-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A shop grid with category chips and a sort; cards lift with a quick-add sliding up and a heart to save, and settle into place when sorted.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createProductGrid, type ShopItem } from '@uispace/core/blocks/product-grid'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-product-grid',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="product-grid" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="product-grid-head">
        <div>
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </div>
        <div uiRadioGroup [value]="state().sortPick" data-part="product-grid-sort" data-variant="chips" aria-label="Sort" (valueChange)="controller.sort($any($event))">
          @for (s of state().sorts; track s.id) {
            <button uiRadio [value]="s.id">{{ s.label }}</button>
          }
        </div>
      </header>
      <div data-slot="product-grid-bar">
        <div uiRadioGroup [value]="state().catPick" data-part="product-grid-cats" data-variant="chips" aria-label="Category" (valueChange)="controller.cat($any($event))">
          @for (c of state().cats; track c.id) {
            <button uiRadio [value]="c.id">{{ c.label }}</button>
          }
        </div>
        <small aria-live="polite">{{ state().count }}</small>
      </div>
      <ul data-slot="product-grid-list">
        @for (x of state().items; track x.key) {
          <li data-slot="product-grid-card" [style.--i]="x.i" [style.--hue]="x.hue">
            <div data-slot="product-grid-media">
              @if (x.image) {
                <img data-slot="product-grid-image" alt draggable="false" decoding="async" [attr.src]="x.image" />
              }
              <i aria-hidden="true"></i>
              @if (x.badge) {
                <span data-slot="product-grid-badge">{{ x.badge }}</span>
              }
              <button type="button" data-slot="product-grid-save" [attr.aria-pressed]="x.saved ? 'true' : 'false'" [attr.aria-label]="x.saveLabel" (click)="controller.save(x.id)"></button>
              <button type="button" data-slot="product-grid-add" [attr.data-added]="x.added ? '' : undefined" (click)="controller.add(x.id)">{{ x.addLabel }}</button>
            </div>
            <div data-slot="product-grid-body">
              <span>
                <b>{{ x.name }}</b>
                <small>
                  {{ x.category }}
                  @if (x.stars) {
                    <span> · {{ x.stars }}</span>
                  }
                </small>
              </span>
              <b>{{ x.money }}</b>
            </div>
          </li>
        }
      </ul>
    </section>
  `,
})
export class ProductGrid {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly items = input.required<ShopItem[]>()
  readonly currency = input<string>()
  readonly add = output<{ id: string }>()
  /** The class on <us-product-grid>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createProductGrid({
    heading: undefined as unknown as string,
    subheading: undefined,
    items: [] as ShopItem[],
    currency: undefined,
    onAdd: (event) => this.add.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="product-grid"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'product-grid', controller: this.controller, agent: {'actions':{'cat':'Show one category: pass its id.','sort':'Sort by \'featured\', \'low\' (price, low to high) or \'high\'.','save':'Save a product, or take it off the saved list: pass its id.','add':'Add a product to the cart: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

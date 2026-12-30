// Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createOrderSummary, type OrderLine } from '@uispace/core/order-summary'

@Component({
  selector: 'us-order-summary',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="order-summary" data-us [attr.class]="hostClass()">
      <header data-slot="order-summary-head"><h3>Your order</h3><small>{{ state().count }}</small></header>
      <ul data-slot="order-summary-lines">
        @for (x of state().lines; track x.id) {
          <li data-slot="order-summary-line" [style.--hue]="x.hue" [style.--i]="x.i">
            <span data-slot="order-summary-thumb" aria-hidden="true">
              @if (x.image) {
                <img data-slot="order-summary-image" alt draggable="false" decoding="async" [attr.src]="x.image" />
              }
              {{ x.initial }}
            </span>
            <span data-slot="order-summary-what"><b>{{ x.name }}</b><small>{{ x.variant }}</small></span>
            <span data-slot="order-summary-qty" role="group" [attr.aria-label]="'Quantity of ' + x.name">
              <button type="button" aria-label="Fewer" [disabled]="x.one" (click)="controller.dec(x.id)">−</button>
              <output aria-live="polite">{{ x.qty }}</output>
              <button type="button" aria-label="More" (click)="controller.inc(x.id)">+</button>
            </span>
            <b data-slot="order-summary-price">{{ x.total }}</b>
            <button type="button" data-slot="order-summary-remove" [attr.aria-label]="'Remove ' + x.name" (click)="controller.remove(x.id)">×</button>
          </li>
        }
      </ul>
      @if (state().empty) {
        <p data-slot="order-summary-empty">Your bag is empty.</p>
      }
      @if (state().nudge) {
        <div data-slot="order-summary-free" [style.--pct]="state().freePct">
          <small>{{ state().nudge }}</small>
          <span aria-hidden="true"></span>
        </div>
      }
      <div data-slot="order-summary-promo" [attr.data-bad]="state().bad ? '' : undefined">
        <input data-slot="order-summary-code" placeholder="Promo code" aria-label="Promo code" autocomplete="off" />
        <button type="button" data-slot="button" data-variant="outline" (click)="controller.apply()">Apply</button>
      </div>
      <dl data-slot="order-summary-totals">
        <div><dt>Subtotal</dt><dd>{{ state().subtotal }}</dd></div>
        @if (state().hasDiscount) {
          <div data-slot="order-summary-discount">
            <dt>
              Code 
              {{ state().code }}

              <button type="button" aria-label="Remove code" (click)="controller.clearCode()">×</button>
            </dt>
            <dd>{{ state().discount }}</dd>
          </div>
        }
        <div><dt>Shipping</dt><dd>{{ state().shipping }}</dd></div>
        <div data-slot="order-summary-total">
          <dt>Total</dt>
          <dd aria-live="polite">{{ state().total }}</dd>
        </div>
      </dl>
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Check out with the order as it is." [disabled]="state().empty" (click)="controller.checkout()">Check out</button>
    </section>
  `,
})
export class OrderSummary {
  readonly lines = input.required<OrderLine[]>()
  readonly currency = input<string>()
  readonly freeOver = input<number>()
  readonly shipping = input<number>()
  readonly codes = input<Record<string, number>>()
  readonly checkout = output<{ total: number }>()
  /** The class on <us-order-summary>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrderSummary({
    lines: [] as OrderLine[],
    currency: undefined,
    freeOver: undefined,
    shipping: undefined,
    codes: undefined,
    onCheckout: (event) => this.checkout.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setFreeOver(this.freeOver()))
    effect(() => this.controller.setShipping(this.shipping()))
    effect(() => this.controller.setCodes(this.codes()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="order-summary"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'order-summary', controller: this.controller, agent: {'actions':{'inc':'Add one of a line: pass its id.','dec':'Take one off a line: pass its id.','remove':'Remove a line from the order: pass its id.','type':'Write a promo code in the field: pass the code.','apply':'Apply the promo code in the field.','clearCode':'Take the promo code off.','checkout':'Check out with the order as it is.'},'confirm':{'checkout':'Check out with the order as it is.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

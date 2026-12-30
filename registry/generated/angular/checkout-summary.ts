// Generated from registry/checkout-summary/checkout-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCheckoutSummary, type CheckoutLine, type Delivery } from '@uispace/core/blocks/checkout-summary'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-checkout-summary',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="checkout-summary" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="checkout-summary-grid" [attr.data-done]="state().done ? '' : undefined">
        <div data-slot="checkout-summary-main">
          @if (!state().done) {
            <div data-slot="checkout-summary-form">
              <h2>Delivery</h2>
              <div data-slot="checkout-summary-address">
                <b>Ada Lovelace</b>
                <span>12 Rua da Rosa, 1200-385 Lisbon, Portugal</span>
                <button type="button">Change</button>
              </div>
              <div uiRadioGroup [value]="state().deliveryPick" data-part="checkout-summary-options" data-variant="tiles" aria-label="Delivery speed" (valueChange)="controller.delivery($any($event))">
                @for (d of state().deliveries; track d.id) {
                  <button uiRadio [value]="d.id" [disabled]="state().busy">
                    <i aria-hidden="true"></i>
                    <span><b>{{ d.label }}</b><small>{{ d.days }}</small></span>
                    <span>{{ d.money }}</span>
                  </button>
                }
              </div>
              <button type="button" data-slot="checkout-summary-place" data-agent-confirm="Place the order with the chosen delivery." [attr.data-busy]="state().busy ? '' : undefined" (click)="controller.place()">{{ state().button }}</button>
            </div>
          } @else {
            <div data-slot="checkout-summary-done" role="status">
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24"></circle>
                <path d="M15 27l7 7 15-16"></path>
              </svg>
              <h2>Order placed</h2>
              <p>
                Order 
                <b>{{ state().order }}</b>
                 arrives 
                {{ state().when }}
                . A receipt is on its way.
              </p>
              <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.reset()">Back to checkout</button>
            </div>
          }
        </div>
        <aside data-slot="checkout-summary-order">
          <h3>Your order</h3>
          <ul>
            @for (x of state().lines; track x.id) {
              <li [style.--i]="x.i" [style.--hue]="x.hue">
                <span data-slot="checkout-summary-thumb" aria-hidden="true">
                  @if (x.image) {
                    <img data-slot="checkout-summary-image" alt draggable="false" decoding="async" [attr.src]="x.image" />
                  }
                  {{ x.mark }}
                  <small>{{ x.qty }}</small>
                </span>
                <span><b>{{ x.name }}</b><small>{{ x.variant }}</small></span>
                <span>{{ x.money }}</span>
              </li>
            }
          </ul>
          <dl>
            <div><dt>Subtotal</dt><dd>{{ state().sub }}</dd></div>
            <div>
              <dt>Delivery</dt>
              <dd data-slot="checkout-summary-tick">{{ state().ship }}</dd>
            </div>
            <div><dt>Tax</dt><dd>{{ state().tax }}</dd></div>
            <div data-slot="checkout-summary-total">
              <dt>Total</dt>
              <dd aria-live="polite">{{ state().total }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  `,
})
export class CheckoutSummary {
  readonly lines = input.required<CheckoutLine[]>()
  readonly deliveries = input.required<Delivery[]>()
  readonly currency = input<string>()
  readonly tax = input<number>()
  readonly place = output<{ total: number; delivery: string }>()
  /** The class on <us-checkout-summary>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCheckoutSummary({
    lines: [] as CheckoutLine[],
    deliveries: [] as Delivery[],
    currency: undefined,
    tax: undefined,
    onPlace: (event) => this.place.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setLines(this.lines()))
    effect(() => this.controller.setDeliveries(this.deliveries()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setTax(this.tax()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="checkout-summary"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'checkout-summary', controller: this.controller, agent: {'actions':{'delivery':'Choose a delivery option: pass its id.','place':'Place the order with the chosen delivery.','reset':'Start the checkout again.'},'confirm':{'place':'Place the order with the chosen delivery.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

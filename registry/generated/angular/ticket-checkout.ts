// Generated from registry/ticket-checkout/ticket-checkout.spec.mjs: edit the spec, then run `pnpm generate`.
// Ticket checkout: the card fills in as you type and turns over for the security code; paying swaps it for your ticket.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTicketCheckout } from '@uispace/core/blocks/ticket-checkout'
import { EventTicket } from './event-ticket'
import { CreditCard } from './credit-card'

@Component({
  selector: 'us-ticket-checkout',
  imports: [EventTicket, CreditCard],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="ticket-checkout" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="ticket-checkout-grid">
        <article data-slot="block-panel" data-panel="pay">
          <header data-slot="block-panel-head"><h3>Payment</h3></header>
          <form data-slot="ticket-checkout-form" novalidate>
            <p data-slot="ticket-checkout-item">
              <b>{{ state().event }}</b>
              <small>{{ state().date }} · {{ state().venue }}</small>
              <span>{{ state().money }}</span>
            </p>
            <label>
              Name on card
              <input data-slot="input" name="name" autocomplete="cc-name" placeholder="Ada Lovelace" [disabled]="state().paid" />
            </label>
            <label>
              Card number
              <input data-slot="input" name="number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" [disabled]="state().paid" />
            </label>
            <div>
              <label>
                Expiry
                <input data-slot="input" name="expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" [disabled]="state().paid" />
              </label>
              <label>
                CVC
                <input data-slot="input" name="cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" [disabled]="state().paid" />
              </label>
            </div>
            @if (state().error) {
              <p data-slot="ticket-checkout-error" role="alert">{{ state().error }}</p>
            }
            <button type="submit" data-slot="button" data-variant="solid" data-agent-confirm="Pay for the ticket with the card details in the form." [disabled]="state().paid">{{ state().payLabel }}</button>
          </form>
        </article>
        <div data-slot="ticket-checkout-stage" aria-live="polite">
          @if (state().paid) {
            <us-event-ticket [event]="state().event" [date]="state().date" [venue]="state().venue" [seat]="state().seat" [holder]="state().holder" [code]="state().code"></us-event-ticket>
          } @else {
            <us-credit-card [number]="state().number" [name]="state().name" [expiry]="state().expiry" [cvc]="state().cvc" [flipped]="state().flipped"></us-credit-card>
          }
        </div>
      </div>
    </section>
  `,
})
export class TicketCheckout {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly event = input.required<string>()
  readonly date = input.required<string>()
  readonly venue = input.required<string>()
  readonly price = input.required<number>()
  readonly currency = input<string>()
  readonly seat = input<string>()
  readonly pay = output<{ name: string; total: number }>()
  /** The class on <us-ticket-checkout>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTicketCheckout({
    heading: undefined,
    subheading: undefined,
    event: undefined as unknown as string,
    date: undefined as unknown as string,
    venue: undefined as unknown as string,
    price: undefined as unknown as number,
    currency: undefined,
    seat: undefined,
    onPay: (event) => this.pay.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setEvent(this.event()))
    effect(() => this.controller.setDate(this.date()))
    effect(() => this.controller.setVenue(this.venue()))
    effect(() => this.controller.setPrice(this.price()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setSeat(this.seat()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="ticket-checkout"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'ticket-checkout', controller: this.controller, agent: {'actions':{'pay':'Pay for the ticket with the card details in the form.'},'confirm':{'pay':'Pay for the ticket with the card details in the form.'},'secret':['number','expiry','cvc']} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createCreditCard } from '@uispace/core/credit-card'

@Component({
  selector: 'us-credit-card',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="credit-card" data-us [attr.data-flipped]="state().flipped ? '' : undefined" [attr.data-brand]="state().brand" [attr.class]="hostClass()">
      <div data-slot="credit-card-inner">
        <div data-slot="credit-card-front" [attr.aria-hidden]="state().flipped ? 'true' : 'false'">
          <span data-slot="credit-card-chip" aria-hidden="true"></span>
          <span data-slot="credit-card-brand">{{ state().brand }}</span>
          <span data-slot="credit-card-number">{{ state().number }}</span>
          <div data-slot="credit-card-row">
            <span data-slot="credit-card-name">{{ state().name }}</span>
            <span data-slot="credit-card-expiry">{{ state().expiry }}</span>
          </div>
          <span data-slot="credit-card-glare" aria-hidden="true"></span>
        </div>
        <div data-slot="credit-card-back" [attr.aria-hidden]="state().flipped ? 'false' : 'true'">
          <span data-slot="credit-card-stripe" aria-hidden="true"></span>
          <div data-slot="credit-card-signature"><span data-slot="credit-card-cvc">{{ state().cvc }}</span></div>
        </div>
      </div>
      <button type="button" data-slot="credit-card-flip" (click)="controller.flip()">{{ state().flipped ? 'Show front' : 'Show back' }}</button>
    </div>
  `,
})
export class CreditCard {
  readonly number = input<string>()
  readonly name = input<string>()
  readonly expiry = input<string>()
  readonly cvc = input<string>()
  readonly flipped = input<boolean>()

  /** The class on <us-credit-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCreditCard({
    number: undefined,
    name: undefined,
    expiry: undefined,
    cvc: undefined,
    flipped: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setNumber(this.number()))
    effect(() => this.controller.setName(this.name()))
    effect(() => this.controller.setExpiry(this.expiry()))
    effect(() => this.controller.setCvc(this.cvc()))
    effect(() => this.controller.setFlipped(this.flipped()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="credit-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'credit-card', controller: this.controller, agent: {'actions':{'flip':'Turn the card over, to the security code or back.'},'secret':['number','expiry','cvc']} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

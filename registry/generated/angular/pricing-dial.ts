// Generated from registry/pricing-dial/pricing-dial.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPricingDial } from '@uispace/core/blocks/pricing-dial'
import { AngleSlider } from './angle-slider'
import { ToggleGroup } from './toggle-group'
import { NumberTicker } from './number-ticker'

@Component({
  selector: 'us-pricing-dial',
  imports: [AngleSlider, ToggleGroup, NumberTicker],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="pricing-dial" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="pricing-dial-card">
        <div data-slot="pricing-dial-knob">
          <us-angle-slider [value]="state().angle" [step]="6" (valueChange)="controller.dial($event.value)"></us-angle-slider>
          <b aria-live="polite">{{ state().seatText }}</b>
        </div>
        <div data-slot="pricing-dial-price">
          <us-toggle-group [items]="state().billing" [value]="state().billingValue" (valueChange)="controller.billing($event.value)"></us-toggle-group>
          <p>
            <us-number-ticker [value]="state().total" [format]="state().format"></us-number-ticker>
            <small>/month</small>
          </p>
          <small>{{ state().per }}</small>
          <small data-slot="pricing-dial-save">{{ state().saving }}</small>
          <button type="button" data-slot="button" data-variant="solid">Start free trial</button>
        </div>
      </div>
    </section>
  `,
})
export class PricingDial {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly perSeat = input.required<number>()
  readonly maxSeats = input<number>()
  readonly discount = input<number>()
  readonly currency = input<string>()
  readonly change = output<{ seats: number; yearly: boolean; total: number }>()
  /** The class on <us-pricing-dial>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPricingDial({
    heading: undefined,
    subheading: undefined,
    perSeat: undefined as unknown as number,
    maxSeats: undefined,
    discount: undefined,
    currency: undefined,
    onChange: (event) => this.change.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPerSeat(this.perSeat()))
    effect(() => this.controller.setMaxSeats(this.maxSeats()))
    effect(() => this.controller.setDiscount(this.discount()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pricing-dial"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pricing-dial', controller: this.controller, agent: {'actions':{'billing':'Switch billing: pass [\'monthly\'] or [\'yearly\'].'}} })
      el.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

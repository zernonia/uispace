// Generated from registry/pricing-single/pricing-single.spec.mjs: edit the spec, then run `pnpm generate`.
// One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPricingSingle } from '@uispace/core/blocks/pricing-single'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-pricing-single',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="pricing-single" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="pricing-single-card">
        <div data-slot="pricing-single-main">
          <h2>{{ state().plan }}</h2>
          <p>{{ state().text }}</p>
          <div uiSegmentedControl [value]="state().yearly ? 'yearly' : 'monthly'" data-part="pricing-single-period" aria-label="Billing period" (valueChange)="controller.period($any($event) === 'yearly')">
            <span uiSegmentedControlIndicator></span>
            <button uiSegmentedControlItem value="monthly">Monthly</button>
            <button uiSegmentedControlItem value="yearly">
              Yearly
              @if (state().save) {
                <em>{{ state().save }}</em>
              }
            </button>
          </div>
          <ul data-slot="pricing-single-features">
            @for (f of state().features; track f.id) {
              <li [style.--i]="f.i">{{ f.f }}</li>
            }
          </ul>
        </div>
        <div data-slot="pricing-single-side">
          <p data-slot="pricing-single-per">
            <b>{{ state().per }}</b>
            <small> {{ state().perUnit }}</small>
          </p>
          <div data-slot="pricing-single-seats">
            <span>{{ state().unitLabel }}</span>
            <div>
              <button type="button" [attr.aria-label]="state().fewer" [disabled]="state().fewest" (click)="controller.seats(-1)">−</button>
              <output aria-live="polite">{{ state().seats }}</output>
              <button type="button" [attr.aria-label]="state().more" (click)="controller.seats(1)">+</button>
            </div>
          </div>
          <p data-slot="pricing-single-total">
            <span>Total</span>
            <b aria-live="polite">{{ state().total }}<small> / mo</small></b>
          </p>
          <small data-slot="pricing-single-billed">{{ state().billed }}</small>
          <button type="button" data-slot="button" data-variant="solid" (click)="controller.choose()">{{ state().cta }}</button>
        </div>
      </div>
    </section>
  `,
})
export class PricingSingle {
  readonly plan = input.required<string>()
  readonly text = input<string>()
  readonly monthly = input.required<number>()
  readonly yearly = input.required<number>()
  readonly currency = input<string>()
  readonly features = input.required<string[]>()
  readonly minSeats = input<number>()
  readonly unit = input<string>()
  readonly cta = input<string>()
  readonly choose = output<{ seats: number; yearly: boolean; total: number }>()
  /** The class on <us-pricing-single>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPricingSingle({
    plan: undefined as unknown as string,
    text: undefined,
    monthly: undefined as unknown as number,
    yearly: undefined as unknown as number,
    currency: undefined,
    features: [] as string[],
    minSeats: undefined,
    unit: undefined,
    cta: undefined,
    onChoose: (event) => this.choose.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPlan(this.plan()))
    effect(() => this.controller.setText(this.text()))
    effect(() => this.controller.setMonthly(this.monthly()))
    effect(() => this.controller.setYearly(this.yearly()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setFeatures(this.features()))
    effect(() => this.controller.setMinSeats(this.minSeats()))
    effect(() => this.controller.setUnit(this.unit()))
    effect(() => this.controller.setCta(this.cta()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pricing-single"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pricing-single', controller: this.controller, agent: {'actions':{'period':'Bill yearly (true) or monthly (false).','seats':'Add or take away seats: pass how many, negative to take away.','choose':'Choose the plan as it is set.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

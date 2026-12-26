// Generated from registry/pricing-toggle/pricing-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPricingToggle, type Plan } from '@uispace/core/blocks/pricing-toggle'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-pricing-toggle',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="pricing-toggle" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      @if (state().periods) {
        <div uiSegmentedControl [value]="state().yearly ? 'yearly' : 'monthly'" data-part="pricing-toggle-switch" aria-label="Billing period" [attr.data-yearly]="state().yearly ? '' : undefined" (valueChange)="controller.toggle($any($event) === 'yearly')">
          <span uiSegmentedControlIndicator></span>
          <button uiSegmentedControlItem value="monthly">Monthly</button>
          <button uiSegmentedControlItem value="yearly">Yearly<i>−20%</i></button>
        </div>
      }
      <div data-slot="pricing-toggle-plans">
        @for (c of state().cards; track c.id) {
          <article data-slot="pricing-toggle-plan" [attr.data-featured]="c.featured ? '' : undefined">
            @if (c.featured) {
              <span data-slot="pricing-toggle-flag">Most popular</span>
            }
            <h3>{{ c.name }}</h3>
            <p data-slot="pricing-toggle-blurb">{{ c.blurb }}</p>
            <p data-slot="pricing-toggle-price"><strong>{{ c.price }}</strong><span>{{ c.per }}</span></p>
            <button type="button" data-slot="button" [attr.data-variant]="c.featured ? 'solid' : 'outline'" (click)="controller.choose(c.id)">{{ c.cta }}</button>
            <ul>
              @for (f of c.features; track f.id) {
                <li>{{ f.text }}</li>
              }
            </ul>
          </article>
        }
      </div>
    </section>
  `,
})
export class PricingToggle {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly plans = input.required<Plan[]>()
  readonly yearly = input<boolean>()
  readonly currency = input<string>()
  readonly select = output<{ plan: string; yearly: boolean }>()
  /** The class on <us-pricing-toggle>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPricingToggle({
    title: undefined as unknown as string,
    subtitle: undefined,
    plans: [] as Plan[],
    yearly: undefined,
    currency: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setPlans(this.plans()))
    effect(() => this.controller.setYearly(this.yearly()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pricing-toggle"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pricing-toggle', controller: this.controller, agent: {'actions':{'toggle':'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.','choose':'Choose a plan: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

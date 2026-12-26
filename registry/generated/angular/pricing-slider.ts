// Generated from registry/pricing-slider/pricing-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Usage-based pricing: drag the slider to your volume and the price counts to match.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createPricingSlider, type PriceStop } from '@uispace/core/blocks/pricing-slider'

@Component({
  selector: 'us-pricing-slider',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="pricing-slider" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2><p>{{ state().subtitle }}</p></header>
      <div data-slot="pricing-slider-card">
        <div data-slot="pricing-slider-top">
          <p data-slot="pricing-slider-amount">
            <strong>{{ state().amount }}</strong>
            <span>{{ state().unit }}</span>
          </p>
          <p data-slot="pricing-slider-price" aria-live="polite"><strong>{{ state().price }}</strong><span>/ month</span></p>
        </div>
        <input type="range" data-slot="pricing-slider-range" min="0" step="1" [attr.max]="state().max" [attr.aria-label]="state().unit" [attr.aria-valuetext]="state().valueText" [style.--fill]="state().fill" />
        <div data-slot="pricing-slider-ticks" aria-hidden="true">
          @for (t of state().ticks; track t.id) {
            <span [attr.data-on]="t.on ? '' : undefined">{{ t.label }}</span>
          }
        </div>
        <ul data-slot="pricing-slider-features">
          @for (f of state().features; track f.id) {
            <li>{{ f.text }}</li>
          }
        </ul>
        <button type="button" data-slot="button" data-variant="solid" (click)="controller.choose()">{{ state().cta }}</button>
      </div>
    </section>
  `,
})
export class PricingSlider {
  readonly title = input.required<string>()
  readonly subtitle = input<string>()
  readonly unit = input.required<string>()
  readonly stops = input.required<PriceStop[]>()
  readonly index = input<number>()
  readonly currency = input<string>()
  readonly cta = input<string>()
  readonly features = input<string[]>()
  readonly select = output<{ value: number; price: number }>()
  /** The class on <us-pricing-slider>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPricingSlider({
    title: undefined as unknown as string,
    subtitle: undefined,
    unit: undefined as unknown as string,
    stops: [] as PriceStop[],
    index: undefined,
    currency: undefined,
    cta: undefined,
    features: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setUnit(this.unit()))
    effect(() => this.controller.setStops(this.stops()))
    effect(() => this.controller.setIndex(this.index()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setCta(this.cta()))
    effect(() => this.controller.setFeatures(this.features()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pricing-slider"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pricing-slider', controller: this.controller, agent: {'actions':{'choose':'Choose the plan at the volume on the slider.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

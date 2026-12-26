// Generated from registry/pricing-compare/pricing-compare.spec.mjs: edit the spec, then run `pnpm generate`.
// A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createPricingCompare, type CompareRow } from '@uispace/core/blocks/pricing-compare'

@Component({
  selector: 'us-pricing-compare',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="pricing-compare" data-block data-us [attr.class]="hostClass()">
      <header data-slot="block-head"><h2>{{ state().title }}</h2></header>
      <div data-slot="pricing-compare-scroll" tabindex="0" role="region" [attr.aria-label]="state().title">
        <table data-slot="pricing-compare-table">
          <thead>
            <tr>
              <th scope="col"><span data-slot="sr-only">Feature</span></th>
              @for (h of state().heads; track h.id) {
                <th scope="col" [attr.data-featured]="h.featured ? '' : undefined" [attr.data-hot]="h.hot ? '' : undefined" [attr.data-col]="h.index">{{ h.name }}</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (r of state().rows; track r.id) {
              <tr>
                <th scope="row">{{ r.feature }}</th>
                @for (c of r.cells; track c.id) {
                  <td [attr.data-featured]="c.featured ? '' : undefined" [attr.data-hot]="c.hot ? '' : undefined" [attr.data-col]="c.index">
                    @if (c.yes) {
                      <span data-slot="pricing-compare-yes" role="img" aria-label="Included"></span>
                    }
                    @if (c.no) {
                      <span data-slot="pricing-compare-no" role="img" aria-label="Not included"></span>
                    }
                    @if (c.text) {
                      <span>{{ c.text }}</span>
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>
  `,
})
export class PricingCompare {
  readonly title = input.required<string>()
  readonly plans = input.required<string[]>()
  readonly rows = input.required<CompareRow[]>()

  /** The class on <us-pricing-compare>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createPricingCompare({
    title: undefined as unknown as string,
    plans: [] as string[],
    rows: [] as CompareRow[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setTitle(this.title()))
    effect(() => this.controller.setPlans(this.plans()))
    effect(() => this.controller.setRows(this.rows()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="pricing-compare"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'pricing-compare', controller: this.controller, agent: {'actions':{'point':'Light one plan’s column by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
// A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDashboardRevenue, type RevenueRange, type ChartSeries } from '@uispace/core/blocks/dashboard-revenue'
import { AreaChart } from './area-chart'
import { PieChart } from './pie-chart'

@Component({
  selector: 'us-dashboard-revenue',
  imports: [AreaChart, PieChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-revenue" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="dashboard-revenue-layout">
        <div data-slot="dashboard-card" data-wide>
          <header data-slot="dashboard-card-head">
            <div>
              <h2 data-slot="dashboard-heading">{{ state().heading }}</h2>
              <p data-slot="dashboard-total">
                <span data-slot="sr-only">{{ state().final }}</span>
                <b aria-hidden="true">{{ state().total }}</b>
                <span data-slot="dashboard-delta" [attr.data-up]="state().up ? '' : undefined">
                  <span aria-hidden="true">{{ state().delta }}</span>
                  <span data-slot="sr-only">{{ state().deltaLabel }}</span>
                </span>
              </p>
            </div>
            <div data-slot="dashboard-ranges" role="group" aria-label="Range">
              @for (t of state().tabs; track t.id) {
                <button type="button" data-slot="dashboard-range" [attr.aria-pressed]="t.active ? 'true' : 'false'" (click)="controller.select(t.id)">{{ t.label }}</button>
              }
            </div>
          </header>
          <us-area-chart [series]="state().series" [data]="state().rows" [stacked]="true" [format]="{ notation: 'compact' }"></us-area-chart>
        </div>
        <div data-slot="dashboard-card">
          <header data-slot="dashboard-card-head">
            <div>
              <h3 data-slot="dashboard-subheading">Breakdown</h3>
              <p data-slot="dashboard-note">{{ state().period }}</p>
            </div>
          </header>
          <us-pie-chart [data]="state().breakdown" [format]="{ style: 'currency', currency: 'USD', notation: 'compact' }"></us-pie-chart>
        </div>
      </div>
    </section>
  `,
})
export class DashboardRevenue {
  readonly heading = input.required<string>()
  readonly series = input.required<ChartSeries[]>()
  readonly ranges = input.required<RevenueRange[]>()
  readonly range = input<string>()
  readonly currency = input<string>()
  readonly rangeChange = output<{ id: string }>()
  /** The class on <us-dashboard-revenue>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardRevenue({
    heading: undefined as unknown as string,
    series: [] as ChartSeries[],
    ranges: [] as RevenueRange[],
    range: undefined,
    currency: undefined,
    onRangeChange: (event) => this.rangeChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setRanges(this.ranges()))
    effect(() => this.controller.setRange(this.range()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-revenue"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-revenue', controller: this.controller, agent: {'actions':{'select':'Switch the time range: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

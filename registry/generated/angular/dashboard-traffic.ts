// Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
// A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardTraffic, type TrafficList, type ChartSeries, type ChartRow } from '@uispace/core/blocks/dashboard-traffic'
import { ColumnChart } from './column-chart'
import { BarList } from './bar-list'

@Component({
  selector: 'us-dashboard-traffic',
  imports: [ColumnChart, BarList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-traffic" data-block data-us [attr.class]="hostClass()">
      <div data-slot="dashboard-traffic-layout">
        <div data-slot="dashboard-card">
          <header data-slot="dashboard-card-head">
            <div>
              <h2 data-slot="dashboard-heading">{{ state().heading }}</h2>
              <p data-slot="dashboard-total">
                <b>{{ state().visitors }}</b>
                <span data-slot="dashboard-note">{{ state().subtitle }}</span>
              </p>
            </div>
          </header>
          <us-column-chart [series]="state().series" [data]="state().days" [stacked]="true" [format]="{ notation: 'compact' }"></us-column-chart>
        </div>
        <div data-slot="dashboard-card">
          <div data-slot="dashboard-tabs" role="tablist" aria-label="Top lists">
            @for (t of state().tabs; track t.id) {
              <button type="button" role="tab" data-slot="dashboard-tab" [attr.data-id]="t.id" [attr.aria-selected]="t.active ? 'true' : 'false'" [attr.tabindex]="t.active ? 0 : -1" (click)="controller.select(t.id)">{{ t.label }}</button>
            }
          </div>
          <div data-slot="dashboard-tab-panel" role="tabpanel" [attr.aria-label]="state().listLabel">
            <us-bar-list [data]="state().items" [limit]="6" [valueLabel]="'visitors'"></us-bar-list>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class DashboardTraffic {
  readonly heading = input.required<string>()
  readonly subtitle = input<string>()
  readonly series = input.required<ChartSeries[]>()
  readonly days = input.required<ChartRow[]>()
  readonly lists = input.required<TrafficList[]>()

  /** The class on <us-dashboard-traffic>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardTraffic({
    heading: undefined as unknown as string,
    subtitle: undefined,
    series: [] as ChartSeries[],
    days: [] as ChartRow[],
    lists: [] as TrafficList[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubtitle(this.subtitle()))
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setLists(this.lists()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-traffic"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-traffic', controller: this.controller, agent: {'actions':{'select':'Switch the ranked list: pass the tab id (pages, sources or countries).'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/dashboard-overview/dashboard-overview.spec.mjs: edit the spec, then run `pnpm generate`.
// A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createDashboardOverview, type OverviewRange } from '@uispace/core/blocks/dashboard-overview'
import { PillTabs } from './pill-tabs'
import { StatCard } from './stat-card'
import { AreaChart } from './area-chart'
import { BarList } from './bar-list'

@Component({
  selector: 'us-dashboard-overview',
  imports: [PillTabs, StatCard, AreaChart, BarList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-overview" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dashboard-overview-bar">
        <p>Overview</p>
        <us-pill-tabs [items]="state().tabs" [value]="state().rangeId" (change)="controller.range($event.item.id)"></us-pill-tabs>
      </div>
      <ul data-slot="dashboard-overview-stats">
        @for (s of state().stats; track s.id) {
          <li>
            <us-stat-card [label]="s.label" [value]="s.value" [previous]="s.previous" [format]="s.format" [points]="s.points" [better]="s.better" [period]="s.period"></us-stat-card>
          </li>
        }
      </ul>
      <div data-slot="dashboard-overview-grid">
        <article data-slot="block-panel" data-panel="traffic">
          <header data-slot="block-panel-head"><h3>Traffic by source</h3></header>
          <us-area-chart [series]="state().series" [data]="state().rows"></us-area-chart>
        </article>
        <article data-slot="block-panel" data-panel="pages">
          <header data-slot="block-panel-head"><h3>Top pages</h3></header>
          <us-bar-list valueLabel="Views" [data]="state().pages"></us-bar-list>
        </article>
      </div>
    </section>
  `,
})
export class DashboardOverview {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly ranges = input.required<OverviewRange[]>()
  readonly range = input<string>()
  readonly rangeChange = output<{ range: string }>()
  /** The class on <us-dashboard-overview>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardOverview({
    heading: undefined,
    subheading: undefined,
    ranges: [] as OverviewRange[],
    range: undefined,
    onRangeChange: (event) => this.rangeChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setRanges(this.ranges()))
    effect(() => this.controller.setRange(this.range()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-overview"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-overview', controller: this.controller, agent: {'actions':{'range':'Switch the time range: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

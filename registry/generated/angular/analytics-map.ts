// Generated from registry/analytics-map/analytics-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAnalyticsMap, type MapPoint, type GeoInput, type BarListItem, type DonutDatum, type VisitorFigure } from '@uispace/maps/blocks/analytics-map'
import { StatCard } from './stat-card'
import { DotMap } from './dot-map'
import { BarList } from './bar-list'
import { DonutChart } from './donut-chart'

@Component({
  selector: 'us-analytics-map',
  imports: [StatCard, DotMap, BarList, DonutChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="analytics-map" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <ul data-slot="analytics-map-figures">
        @for (f of state().figures; track f.id) {
          <li>
            <us-stat-card period="yesterday" [label]="f.label" [value]="f.value" [previous]="f.previous" [points]="f.points"></us-stat-card>
          </li>
        }
      </ul>
      <div data-slot="analytics-map-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head">
            <h3>Visitors right now</h3>
            <span data-slot="analytics-map-live" [attr.data-on]="state().live ? '' : undefined"><i aria-hidden="true"></i>{{ state().liveLabel }}</span>
          </header>
          <us-dot-map label="Online" [geo]="state().geo" [points]="state().points"></us-dot-map>
        </article>
        <div data-slot="analytics-map-side">
          <article data-slot="block-panel" data-panel="countries">
            <header data-slot="block-panel-head"><h3>Top countries</h3></header>
            <us-bar-list valueLabel="Visitors" [data]="state().countries" [limit]="6"></us-bar-list>
          </article>
          <article data-slot="block-panel" data-panel="devices">
            <header data-slot="block-panel-head"><h3>Devices</h3></header>
            <us-donut-chart label="Sessions" [data]="state().devices"></us-donut-chart>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class AnalyticsMap {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly geo = input.required<GeoInput>()
  readonly visitors = input.required<MapPoint[]>()
  readonly countries = input<BarListItem[]>()
  readonly devices = input<DonutDatum[]>()
  readonly figures = input<VisitorFigure[]>()
  readonly live = input<boolean>()
  readonly visit = output<{ id: string }>()
  /** The class on <us-analytics-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAnalyticsMap({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    visitors: [] as MapPoint[],
    countries: undefined,
    devices: undefined,
    figures: undefined,
    live: undefined,
    onVisit: (event) => this.visit.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setVisitors(this.visitors()))
    effect(() => this.controller.setCountries(this.countries()))
    effect(() => this.controller.setDevices(this.devices()))
    effect(() => this.controller.setFigures(this.figures()))
    effect(() => this.controller.setLive(this.live()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="analytics-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'analytics-map', controller: this.controller, agent: {'actions':{'visit':'Add one more visitor to the map (a demo of live traffic).'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

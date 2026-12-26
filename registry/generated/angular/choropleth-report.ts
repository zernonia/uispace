// Generated from registry/choropleth-report/choropleth-report.spec.mjs: edit the spec, then run `pnpm generate`.
// A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createChoroplethReport, type GeoInput, type MapMetric } from '@uispace/maps/blocks/choropleth-report'
import { PillTabs } from './pill-tabs'
import { ChoroplethMap } from './choropleth-map'
import { BarList } from './bar-list'

@Component({
  selector: 'us-choropleth-report',
  imports: [PillTabs, ChoroplethMap, BarList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="choropleth-report" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="choropleth-report-bar">
        <us-pill-tabs [items]="state().tabs" [value]="state().metricId" (change)="controller.metric($event.item.id)"></us-pill-tabs>
        <small>{{ state().best }}</small>
      </div>
      <div data-slot="choropleth-report-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head">
            <h3>By country</h3>
            <small data-slot="block-note">{{ state().countries }}</small>
          </header>
          <us-choropleth-map [geo]="state().geo" [data]="state().data" [label]="state().label" [format]="state().format" [tint]="state().tint"></us-choropleth-map>
        </article>
        <article data-slot="block-panel" data-panel="rank">
          <header data-slot="block-panel-head"><h3>Leaders</h3></header>
          <p data-slot="block-note">{{ state().rankTitle }}</p>
          <us-bar-list [data]="state().top" [limit]="state().topCount" [valueLabel]="state().label" [format]="state().format"></us-bar-list>
        </article>
      </div>
    </section>
  `,
})
export class ChoroplethReport {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly geo = input.required<GeoInput>()
  readonly metrics = input.required<MapMetric[]>()
  readonly metric = input<string>()
  readonly top = input<number>()
  readonly metricChange = output<{ id: string }>()
  /** The class on <us-choropleth-report>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createChoroplethReport({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    metrics: [] as MapMetric[],
    metric: undefined,
    top: undefined,
    onMetricChange: (event) => this.metricChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setMetrics(this.metrics()))
    effect(() => this.controller.setMetric(this.metric()))
    effect(() => this.controller.setTop(this.top()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="choropleth-report"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'choropleth-report', controller: this.controller, agent: {'actions':{'metric':'Switch the metric on the map: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

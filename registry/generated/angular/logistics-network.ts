// Generated from registry/logistics-network/logistics-network.spec.mjs: edit the spec, then run `pnpm generate`.
// Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLogisticsNetwork, type MapPoint, type MapFlow, type GeoInput, type NetworkFigure } from '@uispace/maps/blocks/logistics-network'
import { FlowMap } from './flow-map'
import { BarList } from './bar-list'

@Component({
  selector: 'us-logistics-network',
  imports: [FlowMap, BarList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="logistics-network" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="logistics-network-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Lanes this week</h3></header>
          <us-flow-map projection="mercator" [geo]="state().geo" [points]="state().hubs" [flows]="state().lanes" [label]="state().unit"></us-flow-map>
        </article>
        <aside data-slot="logistics-network-side" aria-label="Network figures">
          <dl data-slot="block-figures" data-cards>
            @for (f of state().figures; track f.id) {
              <div>
                <dt>{{ f.label }}</dt>
                <dd>
                  {{ f.value }}
                  @if (f.note) {
                    <small>{{ f.note }}</small>
                  }
                </dd>
              </div>
            }
          </dl>
          <article data-slot="block-panel" data-panel="lanes">
            <header data-slot="block-panel-head"><h3>Busiest lanes</h3></header>
            <us-bar-list [data]="state().busiest" [valueLabel]="state().unit" [limit]="6"></us-bar-list>
          </article>
        </aside>
      </div>
    </section>
  `,
})
export class LogisticsNetwork {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly geo = input.required<GeoInput>()
  readonly hubs = input.required<MapPoint[]>()
  readonly lanes = input.required<MapFlow[]>()
  readonly figures = input<NetworkFigure[]>()
  readonly unit = input<string>()

  /** The class on <us-logistics-network>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLogisticsNetwork({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    hubs: [] as MapPoint[],
    lanes: [] as MapFlow[],
    figures: undefined,
    unit: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setHubs(this.hubs()))
    effect(() => this.controller.setLanes(this.lanes()))
    effect(() => this.controller.setFigures(this.figures()))
    effect(() => this.controller.setUnit(this.unit()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="logistics-network"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'logistics-network', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

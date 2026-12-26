// Generated from registry/uptime-monitor/uptime-monitor.spec.mjs: edit the spec, then run `pnpm generate`.
// A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createUptimeMonitor, type EdgeRegion } from '@uispace/maps/blocks/uptime-monitor'
import { Status } from './status'
import { TileMap } from './tile-map'
import { UptimeBars } from './uptime-bars'

@Component({
  selector: 'us-uptime-monitor',
  imports: [Status, TileMap, UptimeBars],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="uptime-monitor" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="uptime-monitor-bar">
        <us-status [status]="state().overallStatus" [label]="state().overall"></us-status>
        <small>{{ state().summary }}</small>
      </div>
      <div data-slot="uptime-monitor-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Edge network</h3></header>
          <us-tile-map [markers]="state().markers" [selected]="state().selected" [zoom]="0.85" [center]="[30, 18]" (select)="controller.fromMap($event.id)"></us-tile-map>
        </article>
        <article data-slot="block-panel" data-panel="list">
          <header data-slot="block-panel-head"><h3>Locations</h3></header>
          <ul data-slot="uptime-monitor-list">
            @for (r of state().rows; track r.id) {
              <li>
                <button type="button" [attr.aria-pressed]="r.on ? 'true' : 'false'" [attr.data-status]="r.status" (click)="controller.select(r.id)">
                  <i aria-hidden="true"></i>
                  <span><b>{{ r.label }}</b><small>{{ r.word }}</small></span>
                  <span data-slot="uptime-monitor-nums"><b>{{ r.latency }}</b><small>{{ r.uptime }}</small></span>
                </button>
              </li>
            }
          </ul>
        </article>
      </div>
      <article data-slot="block-panel" data-panel="history">
        <header data-slot="block-panel-head"><h3>History</h3></header>
        <p data-slot="block-note">{{ state().historyTitle }}</p>
        <us-uptime-bars [services]="state().services"></us-uptime-bars>
      </article>
    </section>
  `,
})
export class UptimeMonitor {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly regions = input.required<EdgeRegion[]>()
  readonly selected = input<string>()
  readonly select = output<{ id: string }>()
  /** The class on <us-uptime-monitor>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createUptimeMonitor({
    heading: undefined,
    subheading: undefined,
    regions: [] as EdgeRegion[],
    selected: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setRegions(this.regions()))
    effect(() => this.controller.setSelected(this.selected()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="uptime-monitor"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'uptime-monitor', controller: this.controller, agent: {'actions':{'select':'Choose a location, in the list and on the map: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

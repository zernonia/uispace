// Generated from registry/route-map/route-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createRouteMap, type MapRoute, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/route-map'

@Component({
  selector: 'us-route-map',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="route-map" role="group" data-us [attr.aria-label]="state().summary" [attr.data-ready]="state().ready ? '' : undefined" [attr.data-playing]="state().playing ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="route-map-canvas"></div>
      <div data-slot="route-map-panel">
        <div data-slot="route-map-trip">
          <button type="button" data-slot="route-map-play" [attr.aria-label]="state().playing ? 'Pause' : state().done ? 'Play again' : 'Play'" (click)="controller.toggle()">
            @if (state().playing) {
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
                <path d="M7 4h3v16H7Z"></path>
                <path d="M14 4h3v16h-3Z"></path>
              </svg>
            }
            @if (!state().playing) {
              <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M7 4v16l13-8Z"></path></svg>
            }
          </button>
          <p aria-live="polite">
            <b>{{ state().eta }}</b>
            <small>{{ state().done ? 'Arrived' : state().left + ' to go' }}</small>
          </p>
          <div data-slot="route-map-progress" role="progressbar" aria-label="Trip" [attr.aria-valuenow]="state().percent" [style.--p]="state().progress"><i></i></div>
        </div>
        <ul data-slot="route-map-routes" aria-label="Routes">
          @for (r of state().routes; track r.id) {
            <li>
              <button type="button" data-slot="route-map-route" [attr.aria-pressed]="r.selected ? 'true' : 'false'" (click)="controller.select(r.id)">
                <span>{{ r.label }}</span>
                <b>{{ r.time }}</b>
                <small>{{ r.distance + (r.extra ? ' · ' + r.extra : '') }}</small>
              </button>
            </li>
          }
        </ul>
      </div>
      @if (state().attribution) {
        <small data-slot="route-map-attribution">{{ state().attribution }}</small>
      }
    </div>
  `,
})
export class RouteMap {
  readonly routes = input.required<MapRoute[]>()
  readonly stops = input<MapMarker[]>()
  readonly selected = input<string>()
  readonly mapStyle = input<string>()
  readonly playback = input<number>()
  readonly select = output<{ id: string }>()
  readonly arrive = output<{ id: string }>()
  readonly viewportChange = output<{ center: LngLat; zoom: number; bearing: number }>()
  readonly mapLoad = output<{ map: MapInstance }>()
  /** The class on <us-route-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRouteMap({
    routes: [] as MapRoute[],
    stops: undefined,
    selected: undefined,
    mapStyle: undefined,
    playback: undefined,
    onSelect: (event) => this.select.emit(event),
    onArrive: (event) => this.arrive.emit(event),
    onViewportChange: (event) => this.viewportChange.emit(event),
    onMapLoad: (event) => this.mapLoad.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setRoutes(this.routes()))
    effect(() => this.controller.setStops(this.stops()))
    effect(() => this.controller.setSelected(this.selected()))
    effect(() => this.controller.setMapStyle(this.mapStyle()))
    effect(() => this.controller.setPlayback(this.playback()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="route-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'route-map', controller: this.controller, agent: {'actions':{'select':'Open one stop: pass its id.','play':'Play the trip along the route.','pause':'Pause the trip.','toggle':'Play the trip, or pause it.','seek':'Jump along the route: pass 0 (start) to 1 (end).','fit':'Fit the whole route in view.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

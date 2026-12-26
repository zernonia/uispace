// Generated from registry/tile-map/tile-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A real street map you can drag, pinch and turn (MapLibre on CARTO basemaps, light or dark with the page) with markers on it: choosing one flies to it and opens its card, and the buttons zoom, point north again and fit every marker in view.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createTileMap, type MapMarker, type LngLat, type MapInstance } from '@uispace/maps/tile-map'

@Component({
  selector: 'us-tile-map',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="tile-map" role="group" data-us [attr.aria-label]="state().summary" [attr.data-ready]="state().ready ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="tile-map-canvas"></div>
      <div data-slot="tile-map-controls">
        <button type="button" aria-label="Zoom in" [disabled]="state().zoomedIn" (click)="controller.zoomIn()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" aria-label="Zoom out" [disabled]="state().zoomedOut" (click)="controller.zoomOut()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" data-slot="tile-map-compass" aria-label="Point north" [attr.data-rotated]="state().rotated ? '' : undefined" (click)="controller.north()" [style.--bearing]="state().bearing">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M12 3 16 12H8Z"></path>
            <path d="M8 12h8l-4 9Z"></path>
          </svg>
        </button>
        <button type="button" aria-label="Show all places" (click)="controller.fitAll()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M3 8V3h5"></path>
            <path d="M21 8V3h-5"></path>
            <path d="M3 16v5h5"></path>
            <path d="M21 16v5h-5"></path>
          </svg>
        </button>
      </div>
      @if (state().card) {
        <div data-slot="tile-map-card" role="group" [attr.aria-label]="state().card?.label ?? ''" [attr.data-below]="state().card?.below ? '' : undefined" [style.--x]="state().card?.x ?? '0px'" [style.--y]="state().card?.y ?? '0px'">
          <b>{{ state().card?.label ?? '' }}</b>
          @if (state().card?.detail) {
            <small>{{ state().card?.detail ?? '' }}</small>
          }
          <button type="button" data-slot="tile-map-close" aria-label="Close" (click)="controller.select('')">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      }
      @if (state().attribution) {
        <small data-slot="tile-map-attribution">{{ state().attribution }}</small>
      }
    </div>
  `,
})
export class TileMap {
  readonly markers = input<MapMarker[]>()
  readonly center = input<LngLat>()
  readonly zoom = input<number>()
  readonly selected = input<string>()
  readonly mapStyle = input<string>()
  readonly select = output<{ id: string }>()
  readonly viewportChange = output<{ center: LngLat; zoom: number; bearing: number }>()
  readonly mapLoad = output<{ map: MapInstance }>()
  /** The class on <us-tile-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createTileMap({
    markers: undefined,
    center: undefined,
    zoom: undefined,
    selected: undefined,
    mapStyle: undefined,
    onSelect: (event) => this.select.emit(event),
    onViewportChange: (event) => this.viewportChange.emit(event),
    onMapLoad: (event) => this.mapLoad.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setMarkers(this.markers()))
    effect(() => this.controller.setCenter(this.center()))
    effect(() => this.controller.setZoom(this.zoom()))
    effect(() => this.controller.setSelected(this.selected()))
    effect(() => this.controller.setMapStyle(this.mapStyle()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="tile-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'tile-map', controller: this.controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','north':'Point the map north again.','fitAll':'Fit every place in view.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

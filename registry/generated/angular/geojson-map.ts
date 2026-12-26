// Generated from registry/geojson-map/geojson-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createGeojsonMap, type MapFeatureCollection, type MapKind, type LngLat, type MapInstance } from '@uispace/maps/geojson-map'

@Component({
  selector: 'us-geojson-map',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="geojson-map" role="group" data-us [attr.aria-label]="state().summary" [attr.data-ready]="state().ready ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="geojson-map-canvas"></div>
      <div data-slot="geojson-map-legend" role="group" aria-label="Show or hide">
        @for (k of state().legend; track k.id) {
          <button type="button" [attr.aria-pressed]="k.shown ? 'true' : 'false'" (click)="controller.toggle(k.id)" [style.--c]="k.color">
            <i aria-hidden="true"></i>
            <span aria-hidden="true">{{ k.label }}</span>
            <small aria-hidden="true">{{ k.count }}</small>
            <span data-slot="sr-only">{{ k.name }}</span>
          </button>
        }
      </div>
      <div data-slot="geojson-map-controls">
        <button type="button" aria-label="Zoom in" (click)="controller.zoomIn()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" aria-label="Zoom out" (click)="controller.zoomOut()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M5 12h14"></path></svg>
        </button>
        <button type="button" aria-label="Show all" (click)="controller.fitAll()">
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon>
            <path d="M3 8V3h5"></path>
            <path d="M21 8V3h-5"></path>
            <path d="M3 16v5h5"></path>
            <path d="M21 16v5h-5"></path>
          </svg>
        </button>
      </div>
      @if (state().tip) {
        <div data-slot="geojson-map-tip" aria-hidden="true" [style.--x]="state().tip?.x ?? '0px'" [style.--y]="state().tip?.y ?? '0px'">
          <b>{{ state().tip?.label ?? '' }}</b>
          <small>{{ state().tip?.kind ?? '' }}</small>
        </div>
      }
      @if (state().card) {
        <div data-slot="geojson-map-card" role="group" [attr.aria-label]="state().card?.label ?? ''" [attr.data-below]="state().card?.below ? '' : undefined" [style.--x]="state().card?.x ?? '0px'" [style.--y]="state().card?.y ?? '0px'">
          <small>{{ state().card?.kind ?? '' }}</small>
          <b>{{ state().card?.label ?? '' }}</b>
          @if (state().card?.detail) {
            <p>{{ state().card?.detail ?? '' }}</p>
          }
          <button type="button" data-slot="geojson-map-close" aria-label="Close" (click)="controller.select('')">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      }
      @if (state().attribution) {
        <small data-slot="geojson-map-attribution">{{ state().attribution }}</small>
      }
    </div>
  `,
})
export class GeojsonMap {
  readonly data = input.required<MapFeatureCollection>()
  readonly kinds = input<MapKind[]>()
  readonly center = input<LngLat>()
  readonly zoom = input<number>()
  readonly selected = input<string>()
  readonly mapStyle = input<string>()
  readonly select = output<{ id: string }>()
  readonly viewportChange = output<{ center: LngLat; zoom: number; bearing: number }>()
  readonly mapLoad = output<{ map: MapInstance }>()
  /** The class on <us-geojson-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGeojsonMap({
    data: undefined as unknown as MapFeatureCollection,
    kinds: undefined,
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
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setKinds(this.kinds()))
    effect(() => this.controller.setCenter(this.center()))
    effect(() => this.controller.setZoom(this.zoom()))
    effect(() => this.controller.setSelected(this.selected()))
    effect(() => this.controller.setMapStyle(this.mapStyle()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="geojson-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'geojson-map', controller: this.controller, agent: {'actions':{'select':'Open one feature: pass its id.','toggle':'Hide or show one kind of feature: pass the kind as in the legend.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every feature in view.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

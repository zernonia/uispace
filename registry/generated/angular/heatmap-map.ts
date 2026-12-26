// Generated from registry/heatmap-map/heatmap-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeatmapMap, type MapPoint, type LngLat, type MapInstance } from '@uispace/maps/heatmap-map'

@Component({
  selector: 'us-heatmap-map',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="heatmap-map" role="group" data-us [attr.aria-label]="state().summary" [attr.data-ready]="state().ready ? '' : undefined" [attr.data-globe]="state().globe ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="heatmap-map-canvas"></div>
      <div data-slot="heatmap-map-legend">
        <p>
          <b>{{ state().count }}</b>
          <small>{{ state().label }}</small>
        </p>
        <div data-slot="heatmap-map-scale" aria-hidden="true">
          @for (s of state().steps; track s.id) {
            <i [attr.data-step]="s.id"></i>
          }
        </div>
        <p data-slot="heatmap-map-ends">
          <small>{{ state().low }}</small>
          <small>{{ state().mode }}</small>
          <small>{{ state().high }}</small>
        </p>
      </div>
      <div data-slot="heatmap-map-controls">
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
      @if (state().card) {
        <div data-slot="heatmap-map-card" role="group" [attr.aria-label]="state().card?.label ?? ''" [attr.data-below]="state().card?.below ? '' : undefined" [style.--x]="state().card?.x ?? '0px'" [style.--y]="state().card?.y ?? '0px'">
          <b>{{ state().card?.label ?? '' }}</b>
          <small>{{ state().card?.where ?? '' }}</small>
          <button type="button" data-slot="heatmap-map-close" aria-label="Close" (click)="controller.select('')">
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
      }
      @if (state().attribution) {
        <small data-slot="heatmap-map-attribution">{{ state().attribution }}</small>
      }
    </div>
  `,
})
export class HeatmapMap {
  readonly points = input.required<MapPoint[]>()
  readonly center = input<LngLat>()
  readonly zoom = input<number>()
  readonly globe = input<boolean>()
  readonly radius = input<number>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()
  readonly mapStyle = input<string>()
  readonly select = output<{ id: string }>()
  readonly viewportChange = output<{ center: LngLat; zoom: number; bearing: number }>()
  readonly mapLoad = output<{ map: MapInstance }>()
  /** The class on <us-heatmap-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeatmapMap({
    points: [] as MapPoint[],
    center: undefined,
    zoom: undefined,
    globe: undefined,
    radius: undefined,
    label: undefined,
    format: undefined,
    mapStyle: undefined,
    onSelect: (event) => this.select.emit(event),
    onViewportChange: (event) => this.viewportChange.emit(event),
    onMapLoad: (event) => this.mapLoad.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setCenter(this.center()))
    effect(() => this.controller.setZoom(this.zoom()))
    effect(() => this.controller.setGlobe(this.globe()))
    effect(() => this.controller.setRadius(this.radius()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    effect(() => this.controller.setMapStyle(this.mapStyle()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="heatmap-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'heatmap-map', controller: this.controller, agent: {'actions':{'select':'Open one point: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','showPoints':'Zoom in to where single points show, around the densest spot.','fitAll':'Fit every point in view.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

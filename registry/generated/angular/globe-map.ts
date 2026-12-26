// Generated from registry/globe-map/globe-map.spec.mjs: edit the spec, then run `pnpm generate`.
// An orthographic Earth that turns slowly by itself: drag to spin it and fling to let it coast, places breathe on its face, arcs follow great circles with a light running along them, and choosing a place turns the globe to face it.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createGlobeMap, type MapPoint, type GlobeArc, type GeoInput } from '@uispace/maps/globe-map'

@Component({
  selector: 'us-globe-map',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="globe-map" data-us [attr.data-dragging]="state().dragging ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="globe-map-plot" tabindex="0" role="application" aria-roledescription="map" [attr.aria-label]="state().summary">
        <canvas data-slot="globe-map-canvas" aria-hidden="true"></canvas>
        @if (state().tip) {
          <div data-slot="globe-map-tip" aria-hidden="true" [attr.data-below]="state().tip?.below ? '' : undefined" [style.--x]="state().tip?.x ?? '0%'" [style.--y]="state().tip?.y ?? '0%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            @if (state().tip?.value) {
              <b>{{ state().tip?.value ?? '' }}</b>
            }
          </div>
        }
      </div>
      @if (state().list) {
        <ul data-slot="globe-map-places" aria-label="Places">
          @for (m of state().markers; track m.id) {
            <li>
              <button type="button" data-slot="globe-map-place" [attr.aria-pressed]="m.selected ? 'true' : 'false'" [attr.data-active]="m.active ? '' : undefined" (click)="controller.focus(m.id)">
                <i aria-hidden="true"></i>
                <span>{{ m.label }}</span>
                @if (m.value) {
                  <b>{{ m.value }}</b>
                }
              </button>
            </li>
          }
        </ul>
      }
    </figure>
  `,
})
export class GlobeMap {
  readonly geo = input.required<GeoInput>()
  readonly markers = input<MapPoint[]>()
  readonly arcs = input<GlobeArc[]>()
  readonly object = input<string>()
  readonly still = input<boolean>()
  readonly speed = input<number>()
  readonly format = input<Intl.NumberFormatOptions>()
  readonly selected = input<string>()
  readonly list = input<boolean>()
  readonly select = output<{ id: string }>()
  /** The class on <us-globe-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGlobeMap({
    geo: undefined as unknown as GeoInput,
    markers: undefined,
    arcs: undefined,
    object: undefined,
    still: undefined,
    speed: undefined,
    format: undefined,
    selected: undefined,
    list: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setMarkers(this.markers()))
    effect(() => this.controller.setArcs(this.arcs()))
    effect(() => this.controller.setObject(this.object()))
    effect(() => this.controller.setStill(this.still()))
    effect(() => this.controller.setSpeed(this.speed()))
    effect(() => this.controller.setFormat(this.format()))
    effect(() => this.controller.setSelected(this.selected()))
    effect(() => this.controller.setList(this.list()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="globe-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'globe-map', controller: this.controller, agent: {'actions':{'focus':'Turn the globe to face a place and select it: pass its id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/choropleth-map/choropleth-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Regions filled by value in stepped shades of one colour, with a legend of the steps: the region under the pointer shows its value, a click zooms in on it, and the arrows walk the map west to east.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createChoroplethMap, type MapValue, type GeoInput, type MapProjection } from '@uispace/maps/choropleth-map'

@Component({
  selector: 'us-choropleth-map',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="choropleth-map" data-us [attr.data-shown]="state().shown ? '' : undefined" [attr.data-zoomed]="state().zoomed ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="choropleth-map-plot" tabindex="0" role="application" aria-roledescription="map" [attr.aria-label]="state().summary" [style.--ratio]="state().ratio">
        <svg data-slot="choropleth-map-svg" aria-hidden="true" [attr.viewBox]="state().box">
          <g data-slot="choropleth-map-view" [style.--x]="state().view.x" [style.--y]="state().view.y" [style.--k]="state().view.k">
            @for (a of state().areas; track a.id) {
              <path data-slot="choropleth-map-area" [attr.d]="a.d" [attr.data-index]="a.index" [attr.data-active]="a.active ? '' : undefined" [attr.data-dim]="a.dim ? '' : undefined" [attr.data-empty]="a.has ? undefined : ''" [style.--c]="a.color"></path>
            }
          </g>
        </svg>
        @if (state().zoomed) {
          <button type="button" data-slot="choropleth-map-reset" (click)="controller.reset()">{{ 'Zoom out' }}</button>
        }
        @if (state().tip) {
          <div data-slot="choropleth-map-tip" aria-hidden="true" [attr.data-below]="state().tip?.below ? '' : undefined" [style.--x]="state().tip?.x ?? '0%'" [style.--y]="state().tip?.y ?? '0%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            <b>{{ state().tip?.value ?? '' }}</b>
          </div>
        }
      </div>
      <figcaption data-slot="choropleth-map-legend">
        <span>{{ state().label }}</span>
        <ol>
          @for (l of state().legend; track l.id) {
            <li [style.--c]="l.color"><i aria-hidden="true"></i><small>{{ l.label }}</small></li>
          }
        </ol>
      </figcaption>
    </figure>
  `,
})
export class ChoroplethMap {
  readonly geo = input.required<GeoInput>()
  readonly data = input<MapValue[]>()
  readonly object = input<string>()
  readonly projection = input<MapProjection>()
  readonly steps = input<number>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()
  readonly tint = input<string>()

  /** The class on <us-choropleth-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createChoroplethMap({
    geo: undefined as unknown as GeoInput,
    data: undefined,
    object: undefined,
    projection: undefined,
    steps: undefined,
    label: undefined,
    format: undefined,
    tint: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setObject(this.object()))
    effect(() => this.controller.setProjection(this.projection()))
    effect(() => this.controller.setSteps(this.steps()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    effect(() => this.controller.setTint(this.tint()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="choropleth-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'choropleth-map', controller: this.controller, agent: {'actions':{'zoom':'Zoom in on a region by its index; -1 zooms back out.','reset':'Zoom back out to the whole map.','highlight':'Show one region’s value by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

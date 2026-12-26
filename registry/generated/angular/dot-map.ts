// Generated from registry/dot-map/dot-map.spec.mjs: edit the spec, then run `pnpm generate`.
// The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDotMap, type MapPoint, type GeoInput, type MapProjection } from '@uispace/maps/dot-map'

@Component({
  selector: 'us-dot-map',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="dot-map" data-us [attr.data-shown]="state().shown ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="dot-map-plot" tabindex="0" role="application" aria-roledescription="map" [attr.aria-label]="state().summary" [style.--ratio]="state().ratio">
        <svg data-slot="dot-map-svg" aria-hidden="true" [attr.viewBox]="state().box">
          <path data-slot="dot-map-dots" [attr.d]="state().dots"></path>
          @for (p of state().places; track p.key) {
            <g data-slot="dot-map-place" [attr.data-index]="p.index" [attr.data-active]="p.active ? '' : undefined" [attr.data-flash]="p.flash ? '' : undefined" [style.--delay]="p.delay">
              <circle data-slot="dot-map-hit" r="12" [attr.cx]="p.x" [attr.cy]="p.y"></circle>
              <circle data-slot="dot-map-ring" [attr.cx]="p.x" [attr.cy]="p.y" [attr.r]="p.r"></circle>
              <circle data-slot="dot-map-dot" [attr.cx]="p.x" [attr.cy]="p.y" [attr.r]="p.r"></circle>
            </g>
          }
        </svg>
        @if (state().tip) {
          <div data-slot="dot-map-tip" aria-hidden="true" [attr.data-below]="state().tip?.below ? '' : undefined" [style.--x]="state().tip?.x ?? '0%'" [style.--y]="state().tip?.y ?? '0%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            <b>{{ state().tip?.value ?? '' }}</b>
          </div>
        }
      </div>
      @if (state().ranked.length) {
        <figcaption data-slot="dot-map-side">
          <p>
            <small>{{ state().label }}</small>
            <b>{{ state().total }}</b>
          </p>
          <ol>
            @for (r of state().ranked; track r.id) {
              <li [attr.data-active]="r.active ? '' : undefined" [style.--share]="r.share"><span>{{ r.label }}</span><b>{{ r.value }}</b></li>
            }
          </ol>
        </figcaption>
      }
    </figure>
  `,
})
export class DotMap {
  readonly geo = input.required<GeoInput>()
  readonly points = input<MapPoint[]>()
  readonly object = input<string>()
  readonly projection = input<MapProjection>()
  readonly spacing = input<number>()
  readonly top = input<number>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-dot-map>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDotMap({
    geo: undefined as unknown as GeoInput,
    points: undefined,
    object: undefined,
    projection: undefined,
    spacing: undefined,
    top: undefined,
    label: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setObject(this.object()))
    effect(() => this.controller.setProjection(this.projection()))
    effect(() => this.controller.setSpacing(this.spacing()))
    effect(() => this.controller.setTop(this.top()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dot-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dot-map', controller: this.controller, agent: {'actions':{'highlight':'Show one place’s value by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

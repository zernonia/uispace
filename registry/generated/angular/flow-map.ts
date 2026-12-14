// Generated from registry/flow-map/flow-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createFlowMap, type MapPoint, type MapFlow, type GeoInput, type MapProjection } from '@uispace/core/flow-map'

@Component({
  selector: 'us-flow-map',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="flow-map" [attr.data-shown]="state().shown ? '' : undefined">
      <div data-slot="flow-map-plot" tabindex="0" role="img" [attr.aria-label]="state().summary" [style.--ratio]="state().ratio">
        <svg data-slot="flow-map-svg" aria-hidden="true" [attr.viewBox]="state().box">
          <g data-slot="flow-map-land">
            @for (l of state().land; track l.id) {
              <path [attr.d]="l.d"></path>
            }
          </g>
          @for (a of state().arcs; track a.id) {
            <g data-slot="flow-map-arc" [attr.data-index]="a.index" [attr.data-lit]="a.lit ? '' : undefined" [attr.data-dim]="a.dim ? '' : undefined" [style.--w]="a.width" [style.--speed]="a.speed" [style.--delay]="a.delay">
              <path data-slot="flow-map-hit" [attr.d]="a.d"></path>
              <path data-slot="flow-map-line" pathLength="100" [attr.d]="a.d"></path>
              <path data-slot="flow-map-light" pathLength="100" [attr.d]="a.d"></path>
            </g>
          }
          @for (p of state().places; track p.id) {
            <g data-slot="flow-map-place" [attr.data-index]="p.index" [attr.data-active]="p.active ? '' : undefined" [attr.data-dim]="p.dim ? '' : undefined">
              <circle data-slot="flow-map-ring" [attr.cx]="p.x" [attr.cy]="p.y" [attr.r]="p.r"></circle>
              <circle data-slot="flow-map-dot" [attr.cx]="p.x" [attr.cy]="p.y" [attr.r]="p.r"></circle>
              <text data-slot="flow-map-label" [attr.x]="p.lx" [attr.y]="p.y" [attr.text-anchor]="p.anchor">{{ p.label }}</text>
            </g>
          }
        </svg>
        @if (state().tip) {
          <div data-slot="flow-map-tip" aria-hidden="true" [attr.data-below]="state().tip?.below ? '' : undefined" [style.--x]="state().tip?.x ?? '0%'" [style.--y]="state().tip?.y ?? '0%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            <b>{{ state().tip?.value ?? '' }}</b>
            <span>{{ state().tip?.note ?? '' }}</span>
          </div>
        }
      </div>
    </figure>
  `,
})
export class FlowMap {
  readonly geo = input.required<GeoInput>()
  readonly points = input.required<MapPoint[]>()
  readonly flows = input.required<MapFlow[]>()
  readonly object = input<string>()
  readonly projection = input<MapProjection>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  protected readonly controller = createFlowMap({
    geo: undefined as unknown as GeoInput,
    points: [] as MapPoint[],
    flows: [] as MapFlow[],
    object: undefined,
    projection: undefined,
    label: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setGeo(this.geo()))
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setFlows(this.flows()))
    effect(() => this.controller.setObject(this.object()))
    effect(() => this.controller.setProjection(this.projection()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="flow-map"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'flow-map', controller: this.controller, agent: {'actions':{'highlight':'Light one flow by its index; -1 clears it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

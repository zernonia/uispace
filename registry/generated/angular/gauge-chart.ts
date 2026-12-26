// Generated from registry/gauge-chart/gauge-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createGaugeChart, type GaugeZone } from '@uispace/core/gauge-chart'

@Component({
  selector: 'us-gauge-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="gauge-chart" role="meter" data-us [attr.aria-label]="state().label || 'Gauge'" [attr.aria-valuenow]="state().valueNow" [attr.aria-valuemin]="state().valueMin" [attr.aria-valuemax]="state().valueMax" [attr.aria-valuetext]="state().valueText" [attr.data-tone]="state().tone" [attr.class]="hostClass()">
      <svg data-slot="gauge-chart-svg" viewBox="0 0 200 112" aria-hidden="true">
        <path data-slot="gauge-chart-track" d="M20,100 A80,80 0 0 1 180,100"></path>
        @for (z of state().arcs; track z.id) {
          <path data-slot="gauge-chart-zone" d="M6,100 A94,94 0 0 1 194,100" pathLength="100" [attr.data-tone]="z.tone" [attr.stroke-dasharray]="z.dash" [attr.stroke-dashoffset]="z.offset"></path>
        }
        <path data-slot="gauge-chart-fill" d="M20,100 A80,80 0 0 1 180,100" pathLength="100" [attr.stroke-dasharray]="state().fill"></path>
        <g data-slot="gauge-chart-needle" [style.--a]="state().angle">
          <line x1="100" y1="100" x2="100" y2="34"></line>
          <circle cx="100" cy="100" r="7"></circle>
        </g>
      </svg>
      <div data-slot="gauge-chart-readout" aria-hidden="true">
        <b>{{ state().text }}</b>
        @if (state().label) {
          <small>{{ state().label }}</small>
        }
      </div>
      <div data-slot="gauge-chart-range" aria-hidden="true">
        <span>{{ state().min }}</span>
        <span>{{ state().max }}</span>
      </div>
    </figure>
  `,
})
export class GaugeChart {
  readonly value = input.required<number>()
  readonly min = input<number>()
  readonly max = input<number>()
  readonly label = input<string>()
  readonly zones = input<GaugeZone[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-gauge-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createGaugeChart({
    value: undefined as unknown as number,
    min: undefined,
    max: undefined,
    label: undefined,
    zones: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setMin(this.min()))
    effect(() => this.controller.setMax(this.max()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setZones(this.zones()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="gauge-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'gauge-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

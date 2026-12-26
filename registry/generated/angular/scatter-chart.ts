// Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uispace/core/scatter-chart'

@Component({
  selector: 'us-scatter-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="scatter-chart" data-us [attr.class]="hostClass()">
      <div data-slot="scatter-chart-legend" role="group" aria-label="Series">
        @for (l of state().legend; track l.id) {
          <button type="button" data-slot="scatter-chart-legend-item" [attr.aria-pressed]="l.on ? 'true' : 'false'" (click)="controller.toggle(l.id)" [style.--c]="l.color">
            <span data-slot="scatter-chart-swatch" aria-hidden="true"></span>
            {{ l.label }}
          </button>
        }
      </div>
      <div data-slot="scatter-chart-frame">
        @if (state().yLabel) {
          <span data-slot="scatter-chart-y-label" aria-hidden="true">{{ state().yLabel }}</span>
        }
        <div data-slot="scatter-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
          @for (t of state().yTicks; track t.id) {
            <span data-slot="scatter-chart-y-tick" aria-hidden="true" [style.--at]="t.at + '%'">{{ t.label }}</span>
          }
          @for (t of state().xTicks; track t.id) {
            <span data-slot="scatter-chart-x-tick" aria-hidden="true" [style.--at]="t.at + '%'">{{ t.label }}</span>
          }
          @for (d of state().dots; track d.id) {
            <span data-slot="scatter-chart-dot" aria-hidden="true" [attr.data-on]="d.on ? '' : undefined" [attr.data-active]="d.active ? '' : undefined" [style.--x]="d.x" [style.--y]="d.y" [style.--s]="d.s" [style.--c]="d.color" [style.--i]="d.index"></span>
          }
          @if (state().tip) {
            <div data-slot="scatter-chart-tip" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="state().tip?.x ?? '0%'" [style.--y]="state().tip?.y ?? '0%'">
              <b>{{ state().tip?.label ?? '' }}</b>
              <span>{{ state().tip?.xText ?? '' }}</span>
              <span>{{ state().tip?.yText ?? '' }}</span>
            </div>
          }
        </div>
      </div>
      @if (state().xLabel) {
        <p data-slot="scatter-chart-x-label" aria-hidden="true">{{ state().xLabel }}</p>
      }
    </figure>
  `,
})
export class ScatterChart {
  readonly series = input.required<ChartSeries[]>()
  readonly points = input.required<ScatterPoint[]>()
  readonly xLabel = input<string>()
  readonly yLabel = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-scatter-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createScatterChart({
    series: [] as ChartSeries[],
    points: [] as ScatterPoint[],
    xLabel: undefined,
    yLabel: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setPoints(this.points()))
    effect(() => this.controller.setXLabel(this.xLabel()))
    effect(() => this.controller.setYLabel(this.yLabel()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="scatter-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'scatter-chart', controller: this.controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

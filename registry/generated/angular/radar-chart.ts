// Generated from registry/radar-chart/radar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createRadarChart, type ChartSeries, type ChartRow } from '@uispace/core/radar-chart'

@Component({
  selector: 'us-radar-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="radar-chart" data-us [attr.class]="hostClass()">
      <div data-slot="radar-chart-legend" role="group" aria-label="Series">
        @for (l of state().legend; track l.id) {
          <button type="button" data-slot="radar-chart-legend-item" [attr.aria-pressed]="l.on ? 'true' : 'false'" (click)="controller.toggle(l.id)" [style.--c]="l.color">
            <span data-slot="radar-chart-swatch" aria-hidden="true"></span>
            {{ l.label }}
          </button>
        }
      </div>
      <div data-slot="radar-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        <svg data-slot="radar-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
          @for (r of state().rings; track r.id) {
            <polygon data-slot="radar-chart-ring" [attr.points]="r.points"></polygon>
          }
          @for (s of state().spokes; track s.id) {
            <line data-slot="radar-chart-spoke" x1="100" y1="100" [attr.x2]="s.x2" [attr.y2]="s.y2"></line>
          }
          @for (sh of state().shapes; track sh.id) {
            <g data-slot="radar-chart-shape" [attr.data-off]="sh.on ? undefined : ''" [style.--c]="sh.color">
              <polygon [attr.points]="sh.points"></polygon>
              @for (d of sh.dots; track d.id) {
                <circle data-slot="radar-chart-dot" r="3" [attr.cx]="d.cx" [attr.cy]="d.cy" [attr.data-active]="d.active ? '' : undefined"></circle>
              }
            </g>
          }
        </svg>
        @for (a of state().axes; track a.id) {
          <span data-slot="radar-chart-axis" aria-hidden="true" [attr.data-align]="a.align" [attr.data-active]="a.active ? '' : undefined" [style.--x]="a.x" [style.--y]="a.y">{{ a.label }}</span>
        }
        @if (state().tip) {
          <div data-slot="radar-chart-tip" aria-hidden="true">
            <small>{{ state().tip?.label ?? '' }}</small>
            @for (r of (state().tip?.rows ?? []); track r.id) {
              <p data-slot="radar-chart-tip-row" [style.--c]="r.color">
                <i aria-hidden="true"></i>
                <span>{{ r.label }}</span>
                <b>{{ r.value }}</b>
              </p>
            }
          </div>
        }
      </div>
    </figure>
  `,
})
export class RadarChart {
  readonly series = input.required<ChartSeries[]>()
  readonly data = input.required<ChartRow[]>()
  readonly max = input<number>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-radar-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createRadarChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    max: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setMax(this.max()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="radar-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'radar-chart', controller: this.controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

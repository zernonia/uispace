// Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createAreaChart, type ChartSeries, type ChartRow } from '@uispace/core/area-chart'

@Component({
  selector: 'us-area-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="area-chart" data-us [attr.class]="hostClass()">
      <div data-slot="area-chart-legend" role="group" aria-label="Series">
        @for (l of state().legend; track l.id) {
          <button type="button" data-slot="area-chart-legend-item" [attr.aria-pressed]="l.on ? 'true' : 'false'" (click)="controller.toggle(l.id)" [style.--c]="l.color">
            <span data-slot="area-chart-swatch" aria-hidden="true"></span>
            {{ l.label }}
          </button>
        }
      </div>
      <div data-slot="area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="area-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <svg data-slot="area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            @for (p of state().paths; track p.id) {
              <linearGradient x1="0" y1="0" x2="0" y2="1" [attr.id]="p.grad" [style.--c]="p.color">
                <stop data-slot="area-chart-stop-top" offset="0"></stop>
                <stop data-slot="area-chart-stop-bottom" offset="1"></stop>
              </linearGradient>
            }
          </defs>
          @for (p of state().paths; track p.id) {
            <g data-slot="area-chart-series" [attr.data-off]="p.on ? undefined : ''" [style.--c]="p.color">
              <path data-slot="area-chart-area" [attr.d]="p.area" [attr.fill]="p.fill"></path>
              <path data-slot="area-chart-line" [attr.d]="p.line"></path>
            </g>
          }
        </svg>
        @if (state().tip) {
          <div data-slot="area-chart-cursor" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="(state().tip?.x ?? 0) + '%'">
            @for (r of (state().tip?.rows ?? []); track r.id) {
              <span data-slot="area-chart-dot" [style.--y]="r.y + '%'" [style.--c]="r.color"></span>
            }
            <div data-slot="area-chart-tip">
              <small>{{ state().tip?.label ?? '' }}</small>
              @for (r of (state().tip?.rows ?? []); track r.id) {
                <p data-slot="area-chart-tip-row" [style.--c]="r.color">
                  <i aria-hidden="true"></i>
                  <span>{{ r.label }}</span>
                  <b>{{ r.value }}</b>
                </p>
              }
            </div>
          </div>
        }
      </div>
      <div data-slot="area-chart-labels" aria-hidden="true">
        @for (l of state().labels; track l.id) {
          <span data-slot="area-chart-label" [attr.data-edge]="l.edge" [attr.data-minor]="l.minor ? '' : undefined" [style.--x]="l.x + '%'">{{ l.label }}</span>
        }
      </div>
    </figure>
  `,
})
export class AreaChart {
  readonly series = input.required<ChartSeries[]>()
  readonly data = input.required<ChartRow[]>()
  readonly stacked = input<boolean>()
  readonly curve = input<'smooth' | 'linear'>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-area-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAreaChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    stacked: undefined,
    curve: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setStacked(this.stacked()))
    effect(() => this.controller.setCurve(this.curve()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="area-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'area-chart', controller: this.controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

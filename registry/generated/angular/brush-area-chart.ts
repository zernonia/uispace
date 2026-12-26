// Generated from registry/brush-area-chart/brush-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createBrushAreaChart, type BrushSeries, type ChartRow } from '@uispace/core/brush-area-chart'

@Component({
  selector: 'us-brush-area-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="brush-area-chart" data-us [attr.data-dragging]="state().dragging || undefined" [attr.class]="hostClass()">
      <div data-slot="brush-area-chart-legend" role="group" aria-label="Series">
        @for (l of state().legend; track l.id) {
          <button type="button" data-slot="brush-area-chart-legend-item" [attr.aria-pressed]="l.on ? 'true' : 'false'" (click)="controller.toggle(l.id)" [style.--c]="l.color">
            <span data-slot="brush-area-chart-swatch" aria-hidden="true"></span>
            {{ l.label }}
          </button>
        }
      </div>
      <div data-slot="brush-area-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="brush-area-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <svg data-slot="brush-area-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            @for (p of state().paths; track p.id) {
              <linearGradient x1="0" y1="0" x2="0" y2="1" [attr.id]="p.grad" [style.--c]="p.color">
                <stop data-slot="brush-area-chart-stop-top" offset="0"></stop>
                <stop data-slot="brush-area-chart-stop-bottom" offset="1"></stop>
              </linearGradient>
            }
          </defs>
          @for (p of state().paths; track p.id) {
            <g data-slot="brush-area-chart-series" [attr.data-off]="p.on ? undefined : ''" [attr.data-dashed]="p.dashed ? '' : undefined" [style.--c]="p.color">
              @if (p.band) {
                <path data-slot="brush-area-chart-band" [attr.d]="p.band"></path>
              }
              @if (p.area) {
                <path data-slot="brush-area-chart-area" [attr.d]="p.area" [attr.fill]="p.fill"></path>
              }
              <path data-slot="brush-area-chart-line" [attr.d]="p.line"></path>
            </g>
          }
        </svg>
        @if (state().tip) {
          <div data-slot="brush-area-chart-cursor" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="(state().tip?.x ?? 0) + '%'">
            @for (r of (state().tip?.rows ?? []); track r.id) {
              <span data-slot="brush-area-chart-dot" [style.--y]="r.y" [style.--c]="r.color"></span>
            }
            <div data-slot="brush-area-chart-tip">
              <small>{{ state().tip?.label ?? '' }}</small>
              @for (r of (state().tip?.rows ?? []); track r.id) {
                <p data-slot="brush-area-chart-tip-row" [style.--c]="r.color">
                  <i aria-hidden="true"></i>
                  <span>{{ r.label }}</span>
                  <b>{{ r.value }}</b>
                  @if (r.range) {
                    <em>{{ r.range }}</em>
                  }
                </p>
              }
            </div>
          </div>
        }
      </div>
      <div data-slot="brush-area-chart-labels" aria-hidden="true">
        @for (l of state().labels; track l.id) {
          <span data-slot="brush-area-chart-label" [style.--x]="l.x + '%'">{{ l.label }}</span>
        }
      </div>
      <div data-slot="brush-area-chart-navigator" role="group" aria-label="Range in view" [style.--left]="state().window.left" [style.--width]="state().window.width">
        <svg data-slot="brush-area-chart-mini" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          @for (m of state().mini; track m.id) {
            <path data-slot="brush-area-chart-mini-line" [attr.d]="m.line" [attr.data-off]="m.on ? undefined : ''" [style.--c]="m.color"></path>
          }
        </svg>
        <div data-slot="brush-area-chart-window" tabindex="0" role="slider" aria-label="Pan the range" aria-valuemin="0" [attr.aria-valuenow]="state().window.start" [attr.aria-valuemax]="state().window.max" [attr.aria-valuetext]="state().window.from + ' to ' + state().window.to" [attr.data-full]="state().window.full ? '' : undefined"></div>
        <span data-slot="brush-area-chart-handle" data-edge="start" tabindex="0" role="slider" aria-label="Start of the range" aria-valuemin="0" [attr.aria-valuenow]="state().window.start" [attr.aria-valuemax]="state().window.max" [attr.aria-valuetext]="state().window.from"></span>
        <span data-slot="brush-area-chart-handle" data-edge="end" tabindex="0" role="slider" aria-label="End of the range" aria-valuemin="0" [attr.aria-valuenow]="state().window.end" [attr.aria-valuemax]="state().window.max" [attr.aria-valuetext]="state().window.to"></span>
      </div>
      <p data-slot="brush-area-chart-range" aria-live="polite">
        <span>{{ state().window.from + ' – ' + state().window.to }}</span>
        @if (!state().window.full) {
          <button type="button" data-slot="brush-area-chart-reset" (click)="controller.reset()">{{ 'Show all' }}</button>
        }
      </p>
    </figure>
  `,
})
export class BrushAreaChart {
  readonly series = input.required<BrushSeries[]>()
  readonly data = input.required<ChartRow[]>()
  readonly range = input<[number, number]>()
  readonly format = input<Intl.NumberFormatOptions>()
  readonly rangeChange = output<{ start: number; end: number; from: string; to: string }>()
  /** The class on <us-brush-area-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBrushAreaChart({
    series: [] as BrushSeries[],
    data: [] as ChartRow[],
    range: undefined,
    format: undefined,
    onRangeChange: (event) => this.rangeChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setRange(this.range()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="brush-area-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'brush-area-chart', controller: this.controller, agent: {'actions':{'zoom':'Show only rows from a start index to an end index.','reset':'Show the whole series again.','toggle':'Hide or show one series: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

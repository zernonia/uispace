// Generated from registry/composed-chart/composed-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createComposedChart, type ComposedSeries, type ChartRow } from '@uispace/core/composed-chart'

@Component({
  selector: 'us-composed-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="composed-chart" data-us [attr.class]="hostClass()">
      <div data-slot="composed-chart-legend" role="group" aria-label="Series">
        @for (l of state().legend; track l.id) {
          <button type="button" data-slot="composed-chart-legend-item" [attr.data-kind]="l.kind" [attr.aria-pressed]="l.on ? 'true' : 'false'" (click)="controller.toggle(l.id)" [style.--c]="l.color">
            <span data-slot="composed-chart-swatch" aria-hidden="true"></span>
            {{ l.label }}
          </button>
        }
      </div>
      <div data-slot="composed-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary" [style.--bars]="state().barCount">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="composed-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <div data-slot="composed-chart-groups" aria-hidden="true">
          @for (g of state().groups; track g.id) {
            <div data-slot="composed-chart-group" [attr.data-active]="g.active ? '' : undefined">
              <div data-slot="composed-chart-bars">
                @for (b of g.bars; track b.id) {
                  <span data-slot="composed-chart-bar" [attr.data-off]="b.on ? undefined : ''" [style.--c]="b.color" [style.--top]="b.top" [style.--h]="b.h" [style.--j]="b.index"></span>
                }
              </div>
              <span data-slot="composed-chart-label" [attr.data-edge]="g.edge">{{ g.label }}</span>
            </div>
          }
        </div>
        <svg data-slot="composed-chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            @for (p of state().lines; track p.id) {
              <linearGradient x1="0" y1="0" x2="0" y2="1" [attr.id]="p.grad" [style.--c]="p.color">
                <stop data-slot="composed-chart-stop-top" offset="0"></stop>
                <stop data-slot="composed-chart-stop-bottom" offset="1"></stop>
              </linearGradient>
            }
          </defs>
          @for (p of state().lines; track p.id) {
            <g data-slot="composed-chart-series" [attr.data-off]="p.on ? undefined : ''" [attr.data-dashed]="p.dashed ? '' : undefined" [style.--c]="p.color">
              @if (p.area) {
                <path data-slot="composed-chart-area" [attr.d]="p.area" [attr.fill]="p.fill"></path>
              }
              <path data-slot="composed-chart-line" [attr.d]="p.line"></path>
            </g>
          }
        </svg>
        <div data-slot="composed-chart-dots" aria-hidden="true">
          @for (p of state().lines; track p.id) {
            <div data-slot="composed-chart-dot-row" [attr.data-off]="p.on ? undefined : ''" [style.--c]="p.color">
              @for (d of p.dots; track d.id) {
                <span data-slot="composed-chart-dot" [attr.data-active]="d.active ? '' : undefined" [style.--x]="d.x" [style.--y]="d.y"></span>
              }
            </div>
          }
        </div>
        @if (state().tip) {
          <div data-slot="composed-chart-tip" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="(state().tip?.x ?? 0) + '%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            @for (r of (state().tip?.rows ?? []); track r.id) {
              <p data-slot="composed-chart-tip-row" [style.--c]="r.color">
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
export class ComposedChart {
  readonly series = input.required<ComposedSeries[]>()
  readonly data = input.required<ChartRow[]>()
  readonly curve = input<'smooth' | 'linear'>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-composed-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createComposedChart({
    series: [] as ComposedSeries[],
    data: [] as ChartRow[],
    curve: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setCurve(this.curve()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="composed-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'composed-chart', controller: this.controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

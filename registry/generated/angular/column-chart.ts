// Generated from registry/column-chart/column-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns for several series, grouped or stacked: they grow in turn, spring to new values, re-flow when a series is hidden, and show every value for the group under the pointer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createColumnChart, type ChartSeries, type ChartRow } from '@uispace/core/column-chart'

@Component({
  selector: 'us-column-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="column-chart" data-us [attr.data-stacked]="state().stacked ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="column-chart-legend" role="group" aria-label="Series">
        @for (l of state().legend; track l.id) {
          <button type="button" data-slot="column-chart-legend-item" [attr.aria-pressed]="l.on ? 'true' : 'false'" (click)="controller.toggle(l.id)" [style.--c]="l.color">
            <span data-slot="column-chart-swatch" aria-hidden="true"></span>
            {{ l.label }}
          </button>
        }
      </div>
      <div data-slot="column-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="column-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <div data-slot="column-chart-groups" aria-hidden="true">
          @for (g of state().groups; track g.id) {
            <div data-slot="column-chart-group" [attr.data-active]="g.active ? '' : undefined" [attr.data-dim]="g.dim ? '' : undefined" [style.--i]="g.index">
              <div data-slot="column-chart-bars">
                @for (b of g.bars; track b.id) {
                  <span data-slot="column-chart-bar" [attr.data-off]="b.on ? undefined : ''" [style.--c]="b.color" [style.--h]="b.h" [style.--b]="b.b" [style.--j]="b.index"></span>
                }
              </div>
              <span data-slot="column-chart-label">{{ g.label }}</span>
            </div>
          }
        </div>
        @if (state().tip) {
          <div data-slot="column-chart-tip" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="(state().tip?.x ?? 0) + '%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            @for (r of (state().tip?.rows ?? []); track r.id) {
              <p data-slot="column-chart-tip-row" [style.--c]="r.color">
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
export class ColumnChart {
  readonly series = input.required<ChartSeries[]>()
  readonly data = input.required<ChartRow[]>()
  readonly stacked = input<boolean>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-column-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createColumnChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    stacked: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setSeries(this.series()))
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setStacked(this.stacked()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="column-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'column-chart', controller: this.controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

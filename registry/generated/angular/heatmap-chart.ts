// Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createHeatmapChart, type HeatDatum } from '@uispace/core/heatmap-chart'

@Component({
  selector: 'us-heatmap-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="heatmap-chart" data-us [attr.data-shown]="state().shown ? '' : undefined" [attr.class]="hostClass()" [style.--weeks]="state().weeks">
      <div data-slot="heatmap-chart-scroll">
        <div data-slot="heatmap-chart-months" aria-hidden="true">
          @for (m of state().months; track m.id) {
            <span [style.--col]="m.col">{{ m.label }}</span>
          }
        </div>
        <div data-slot="heatmap-chart-body">
          <div data-slot="heatmap-chart-days" aria-hidden="true">
            <span></span>
            <span>Mon</span>
            <span></span>
            <span>Wed</span>
            <span></span>
            <span>Fri</span>
            <span></span>
          </div>
          <div data-slot="heatmap-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
            @for (c of state().cells; track c.id) {
              <span data-slot="heatmap-chart-cell" aria-hidden="true" [attr.data-level]="c.level" [attr.data-active]="c.active ? '' : undefined" [style.--col]="c.col" [style.--row]="c.row" [style.--p]="c.p" [style.--delay]="c.delay"></span>
            }
            @if (state().tip) {
              <div data-slot="heatmap-chart-tip" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--col]="state().tip?.col ?? 1" [style.--row]="state().tip?.row ?? 1">
                <b>{{ state().tip?.text ?? '' }}</b>
                <small>{{ state().tip?.date ?? '' }}</small>
              </div>
            }
          </div>
        </div>
      </div>
      <figcaption data-slot="heatmap-chart-footer">
        <span>{{ state().total }}</span>
        <span data-slot="heatmap-chart-key" aria-hidden="true">
          Less
          @for (k of state().scale; track k.id) {
            <i [style.--p]="k.p"></i>
          }
          More
        </span>
      </figcaption>
    </figure>
  `,
})
export class HeatmapChart {
  readonly data = input.required<HeatDatum[]>()
  readonly unit = input<string>()
  readonly levels = input<number>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-heatmap-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeatmapChart({
    data: [] as HeatDatum[],
    unit: undefined,
    levels: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setUnit(this.unit()))
    effect(() => this.controller.setLevels(this.levels()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="heatmap-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'heatmap-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

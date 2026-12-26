// Generated from registry/box-plot-chart/box-plot-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBoxPlotChart, type BoxGroup } from '@uispace/core/box-plot-chart'

@Component({
  selector: 'us-box-plot-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="box-plot-chart" data-us [attr.class]="hostClass()">
      <div data-slot="box-plot-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="box-plot-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <div data-slot="box-plot-chart-groups" aria-hidden="true">
          @for (b of state().boxes; track b.id) {
            <div data-slot="box-plot-chart-group" [attr.data-active]="b.active ? '' : undefined" [attr.data-dim]="b.dim ? '' : undefined" [style.--c]="b.color" [style.--i]="b.index" [style.--max]="b.max" [style.--q3]="b.q3" [style.--median]="b.median" [style.--q1]="b.q1" [style.--min]="b.min">
              <span data-slot="box-plot-chart-whisker"></span>
              <span data-slot="box-plot-chart-box"></span>
              <span data-slot="box-plot-chart-median"></span>
              @for (o of b.outliers; track o.id) {
                <span data-slot="box-plot-chart-outlier" [style.--y]="o.y"></span>
              }
              <span data-slot="box-plot-chart-label">{{ b.label }}</span>
            </div>
          }
        </div>
        @if (state().tip) {
          <div data-slot="box-plot-chart-tip" aria-hidden="true" [attr.data-side]="state().tip?.side ?? 'right'" [style.--x]="(state().tip?.x ?? 0) + '%'">
            <small>{{ state().tip?.label ?? '' }}</small>
            @for (r of (state().tip?.rows ?? []); track r.id) {
              <p data-slot="box-plot-chart-tip-row"><span>{{ r.label }}</span><b>{{ r.value }}</b></p>
            }
            @if (state().tip?.extra) {
              <em>{{ state().tip?.extra ?? '' }}</em>
            }
          </div>
        }
      </div>
      @if (state().label) {
        <figcaption data-slot="box-plot-chart-caption">{{ state().label }}</figcaption>
      }
    </figure>
  `,
})
export class BoxPlotChart {
  readonly data = input.required<BoxGroup[]>()
  readonly label = input<string>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-box-plot-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBoxPlotChart({
    data: [] as BoxGroup[],
    label: undefined,
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setLabel(this.label()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="box-plot-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'box-plot-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

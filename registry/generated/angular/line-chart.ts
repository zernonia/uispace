// Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createLineChart, type ChartDatum } from '@uispace/core/line-chart'

@Component({
  selector: 'us-line-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="line-chart" data-us [attr.class]="hostClass()">
      <div data-slot="line-chart-plot" tabindex="0" role="application" aria-roledescription="chart" [attr.aria-label]="state().summary">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="line-chart-tick" aria-hidden="true" [style.--y]="tick.y + '%'">{{ tick.label }}</span>
        }
        <svg data-slot="line-chart-svg" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient x1="0" y1="0" x2="0" y2="1" [attr.id]="state().grad">
              <stop data-slot="line-chart-stop-top" offset="0"></stop>
              <stop data-slot="line-chart-stop-bottom" offset="1"></stop>
            </linearGradient>
          </defs>
          <path data-slot="line-chart-area" [attr.d]="state().area" [attr.fill]="state().fill"></path>
          <path data-slot="line-chart-line" [attr.d]="state().line"></path>
        </svg>
        @if (state().tip) {
          <div data-slot="line-chart-cursor" aria-hidden="true" [style.--x]="(state().tip?.x ?? 0) + '%'" [style.--y]="(state().tip?.y ?? 0) + '%'">
            <span data-slot="line-chart-dot"></span>
            <span data-slot="line-chart-tip">
              <small>{{ state().tip?.label ?? '' }}</small>
              <b>{{ state().tip?.value ?? '' }}</b>
            </span>
          </div>
        }
      </div>
      <div data-slot="line-chart-labels" aria-hidden="true">
        @for (l of state().labels; track l.id) {
          <span data-slot="line-chart-label" [style.--x]="l.x + '%'">{{ l.label }}</span>
        }
      </div>
    </figure>
  `,
})
export class LineChart {
  readonly data = input.required<ChartDatum[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-line-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createLineChart({
    data: [] as ChartDatum[],
    format: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setData(this.data()))
    effect(() => this.controller.setFormat(this.format()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="line-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'line-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

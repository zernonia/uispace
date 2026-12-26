// Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars that grow in one after another on a rounded scale, with the value over the bar you point at.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createBarChart, type ChartDatum } from '@uispace/core/bar-chart'

@Component({
  selector: 'us-bar-chart',
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="bar-chart" data-us [attr.class]="hostClass()">
      <div data-slot="bar-chart-grid" aria-hidden="true">
        @for (tick of state().ticks; track tick.id) {
          <span data-slot="bar-chart-tick">{{ tick.label }}</span>
        }
      </div>
      <div data-slot="bar-chart-bars" role="list">
        @for (bar of state().bars; track bar.id) {
          <div data-slot="bar-chart-col" role="listitem" tabindex="0" [attr.aria-label]="bar.aria" [style.--pct]="bar.pct" [style.--i]="bar.index">
            <span data-slot="bar-chart-bar" aria-hidden="true"><span data-slot="bar-chart-value">{{ bar.value }}</span></span>
            <span data-slot="bar-chart-label" aria-hidden="true">{{ bar.label }}</span>
          </div>
        }
      </div>
    </figure>
  `,
})
export class BarChart {
  readonly data = input.required<ChartDatum[]>()
  readonly format = input<Intl.NumberFormatOptions>()

  /** The class on <us-bar-chart>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createBarChart({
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
      const el = host.querySelector<HTMLElement>('[data-slot="bar-chart"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'bar-chart', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars that grow in one after another on a rounded scale, with the value over the bar you point at.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createBarChart, type ChartDatum } from '@uiverse/core/bar-chart'

@Component({
  selector: 'uv-bar-chart',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <figure data-slot="bar-chart">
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
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="bar-chart"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

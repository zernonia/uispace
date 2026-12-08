// Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.

import { afterNextRender, ChangeDetectorRef, Component, contentChild, DestroyRef, ElementRef, effect, inject, input, output, signal, TemplateRef } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDashboardKpis, type Kpi } from '@uiverse/core/blocks/dashboard-kpis'
import { Sparkline } from './sparkline'

@Component({
  selector: 'uv-dashboard-kpis',
  imports: [NgTemplateOutlet, Sparkline],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-kpis" data-block [attr.data-visible]="state().visible ? '' : undefined">
      @if (state().heading) {
        <h2 data-slot="dashboard-heading">{{ state().heading }}</h2>
      }
      <ul data-slot="dashboard-kpis-list">
        @for (k of state().items; track k.id) {
          <li data-slot="dashboard-kpis-card" [style.--i]="k.index">
            <p data-slot="dashboard-kpis-label">{{ k.label }}</p>
            <p data-slot="dashboard-kpis-value">
              <span data-slot="sr-only">{{ k.final }}</span>
              <span aria-hidden="true">{{ k.text }}</span>
            </p>
            <div data-slot="dashboard-kpis-foot">
              <p data-slot="dashboard-delta" [attr.data-up]="k.good ? '' : undefined">
                <span aria-hidden="true">{{ k.delta }}</span>
                <span data-slot="sr-only">{{ k.deltaLabel }}</span>
              </p>
              <uv-sparkline [data]="k.trend" [label]="k.label" [tone]="k.tone"></uv-sparkline>
            </div>
            @if (k.hint) {
              <p data-slot="dashboard-kpis-hint">{{ k.hint }}</p>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class DashboardKpis {
  readonly heading = input<string>()
  readonly items = input.required<Kpi[]>()

  protected readonly controller = createDashboardKpis({
    heading: undefined,
    items: [] as Kpi[],
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setItems(this.items()))
    afterNextRender(() => this.controller.mount(host.querySelector<HTMLElement>('[data-slot="dashboard-kpis"]')!))
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

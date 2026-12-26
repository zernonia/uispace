// Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardKpis, type Kpi } from '@uispace/core/blocks/dashboard-kpis'
import { Sparkline } from './sparkline'

@Component({
  selector: 'us-dashboard-kpis',
  imports: [Sparkline],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-kpis" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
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
              <us-sparkline [data]="k.trend" [label]="k.label" [tone]="k.tone"></us-sparkline>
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

  /** The class on <us-dashboard-kpis>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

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
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-kpis"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-kpis', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

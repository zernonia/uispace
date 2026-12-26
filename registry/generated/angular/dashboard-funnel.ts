// Generated from registry/dashboard-funnel/dashboard-funnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardFunnel, type ChartDatum, type DonutDatum } from '@uispace/core/blocks/dashboard-funnel'
import { FunnelChart } from './funnel-chart'
import { DonutChart } from './donut-chart'

@Component({
  selector: 'us-dashboard-funnel',
  imports: [FunnelChart, DonutChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-funnel" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <dl data-slot="block-figures" data-cards>
        @for (f of state().figures; track f.id) {
          <div>
            <dt>{{ f.label }}</dt>
            <dd>{{ f.value }}<small>{{ f.note }}</small></dd>
          </div>
        }
      </dl>
      <div data-slot="dashboard-funnel-grid">
        <article data-slot="block-panel" data-panel="funnel">
          <header data-slot="block-panel-head"><h3>Funnel</h3></header>
          <us-funnel-chart [data]="state().steps"></us-funnel-chart>
        </article>
        <article data-slot="block-panel" data-panel="sources">
          <header data-slot="block-panel-head"><h3>Where they came from</h3></header>
          <us-donut-chart [data]="state().sources" [label]="state().sourcesLabel"></us-donut-chart>
        </article>
      </div>
    </section>
  `,
})
export class DashboardFunnel {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly steps = input.required<ChartDatum[]>()
  readonly sources = input.required<DonutDatum[]>()
  readonly sourcesLabel = input<string>()

  /** The class on <us-dashboard-funnel>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardFunnel({
    heading: undefined,
    subheading: undefined,
    steps: [] as ChartDatum[],
    sources: [] as DonutDatum[],
    sourcesLabel: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setSteps(this.steps()))
    effect(() => this.controller.setSources(this.sources()))
    effect(() => this.controller.setSourcesLabel(this.sourcesLabel()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-funnel"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-funnel', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

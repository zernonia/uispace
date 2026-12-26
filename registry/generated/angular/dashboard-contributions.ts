// Generated from registry/dashboard-contributions/dashboard-contributions.spec.mjs: edit the spec, then run `pnpm generate`.
// A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardContributions, type HeatDatum, type BarListItem } from '@uispace/core/blocks/dashboard-contributions'
import { NumberTicker } from './number-ticker'
import { HeatmapChart } from './heatmap-chart'
import { BarList } from './bar-list'

@Component({
  selector: 'us-dashboard-contributions',
  imports: [NumberTicker, HeatmapChart, BarList],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-contributions" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dashboard-contributions-top">
        <p data-slot="dashboard-contributions-total">
          <us-number-ticker [value]="state().total"></us-number-ticker>
          <span>{{ state().unit }} this half-year</span>
        </p>
        <dl data-slot="block-figures">
          @for (f of state().figures; track f.id) {
            <div><dt>{{ f.label }}</dt><dd>{{ f.value }}</dd></div>
          }
        </dl>
      </div>
      <div data-slot="dashboard-contributions-grid">
        <article data-slot="block-panel" data-panel="heatmap">
          <header data-slot="block-panel-head"><h3>Activity</h3></header>
          <us-heatmap-chart [data]="state().days" [unit]="state().unit"></us-heatmap-chart>
        </article>
        <article data-slot="block-panel" data-panel="languages">
          <header data-slot="block-panel-head"><h3>Languages</h3></header>
          <us-bar-list valueLabel="Commits" [data]="state().languages"></us-bar-list>
        </article>
      </div>
    </section>
  `,
})
export class DashboardContributions {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly days = input.required<HeatDatum[]>()
  readonly languages = input.required<BarListItem[]>()
  readonly unit = input<string>()

  /** The class on <us-dashboard-contributions>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardContributions({
    heading: undefined,
    subheading: undefined,
    days: [] as HeatDatum[],
    languages: [] as BarListItem[],
    unit: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setLanguages(this.languages()))
    effect(() => this.controller.setUnit(this.unit()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-contributions"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-contributions', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

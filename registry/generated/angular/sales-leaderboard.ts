// Generated from registry/sales-leaderboard/sales-leaderboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createSalesLeaderboard, type Rep } from '@uispace/core/blocks/sales-leaderboard'
import { NumberTicker } from './number-ticker'
import { PillTabs } from './pill-tabs'
import { BarChart } from './bar-chart'

@Component({
  selector: 'us-sales-leaderboard',
  imports: [NumberTicker, PillTabs, BarChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="sales-leaderboard" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="sales-leaderboard-bar">
        <p>
          <small>Closed this period</small>
          <b>
            <us-number-ticker [value]="state().total" [format]="state().format"></us-number-ticker>
          </b>
        </p>
        <us-pill-tabs [items]="state().tabs" [value]="state().periodId" (change)="controller.pick($event.item.id)"></us-pill-tabs>
      </div>
      <div data-slot="sales-leaderboard-grid">
        <ol data-slot="sales-leaderboard-list">
          @for (r of state().board; track r.id) {
            <li [attr.data-top]="r.top ? '' : undefined">
              <span data-slot="sales-leaderboard-rank">{{ r.rank }}</span>
              <span data-slot="social-post-avatar" aria-hidden="true">
                @if (r.avatar) {
                  <img alt decoding="async" [attr.src]="r.avatar" />
                }
                {{ r.initials }}
              </span>
              <b>{{ r.name }}</b>
              <span>{{ r.amount }}</span>
            </li>
          }
        </ol>
        <article data-slot="block-panel" data-panel="bars">
          <header data-slot="block-panel-head"><h3>By rep</h3></header>
          <us-bar-chart [data]="state().bars"></us-bar-chart>
        </article>
      </div>
    </section>
  `,
})
export class SalesLeaderboard {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly reps = input.required<Rep[]>()
  readonly periods = input.required<{ id: string; label: string }[]>()
  readonly period = input<string>()
  readonly currency = input<string>()
  readonly periodChange = output<{ id: string }>()
  /** The class on <us-sales-leaderboard>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createSalesLeaderboard({
    heading: undefined,
    subheading: undefined,
    reps: [] as Rep[],
    periods: [] as { id: string; label: string }[],
    period: undefined,
    currency: undefined,
    onPeriodChange: (event) => this.periodChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setReps(this.reps()))
    effect(() => this.controller.setPeriods(this.periods()))
    effect(() => this.controller.setPeriod(this.period()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="sales-leaderboard"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'sales-leaderboard', controller: this.controller, agent: {'actions':{'pick':'Switch the period: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

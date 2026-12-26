// Generated from registry/dashboard-goals/dashboard-goals.spec.mjs: edit the spec, then run `pnpm generate`.
// Goals as rings that fill to how far along each is, and an overall score on a gauge.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardGoals, type GoalItem, type GaugeZone } from '@uispace/core/blocks/dashboard-goals'
import { GaugeChart } from './gauge-chart'
import { ProgressRing } from './progress-ring'

@Component({
  selector: 'us-dashboard-goals',
  imports: [GaugeChart, ProgressRing],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-goals" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="dashboard-goals-grid">
        <article data-slot="block-panel" data-panel="score">
          <header data-slot="block-panel-head"><h3>{{ state().scoreLabel }}</h3></header>
          <us-gauge-chart [value]="state().score" [zones]="state().zones" [label]="state().scoreLabel"></us-gauge-chart>
        </article>
        <article data-slot="block-panel" data-panel="goals">
          <header data-slot="block-panel-head">
            <h3>Quarter goals</h3>
            <span data-slot="block-note">{{ state().met }}</span>
          </header>
          <ul data-slot="dashboard-goals-list">
            @for (g of state().goals; track g.id) {
              <li [attr.data-met]="g.met ? '' : undefined">
                <us-progress-ring [value]="g.percent"></us-progress-ring>
                <div><b>{{ g.label }}</b><small>{{ g.text }}</small></div>
              </li>
            }
          </ul>
        </article>
      </div>
    </section>
  `,
})
export class DashboardGoals {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly goals = input.required<GoalItem[]>()
  readonly score = input.required<number>()
  readonly scoreLabel = input<string>()
  readonly zones = input<GaugeZone[]>()

  /** The class on <us-dashboard-goals>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardGoals({
    heading: undefined,
    subheading: undefined,
    goals: [] as GoalItem[],
    score: undefined as unknown as number,
    scoreLabel: undefined,
    zones: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setGoals(this.goals()))
    effect(() => this.controller.setScore(this.score()))
    effect(() => this.controller.setScoreLabel(this.scoreLabel()))
    effect(() => this.controller.setZones(this.zones()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-goals"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-goals', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/activity-rings/activity-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createActivityRings, type RingDay } from '@uispace/core/blocks/activity-rings'
import { PillTabs } from './pill-tabs'
import { RadialBarChart } from './radial-bar-chart'
import { Sparkline } from './sparkline'

@Component({
  selector: 'us-activity-rings',
  imports: [PillTabs, RadialBarChart, Sparkline],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="activity-rings" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <us-pill-tabs [items]="state().tabs" [value]="state().dayId" (change)="controller.pick($event.item.id)"></us-pill-tabs>
      <div data-slot="activity-rings-grid">
        <article data-slot="block-panel" data-panel="rings">
          <header data-slot="block-panel-head"><h3>Today</h3></header>
          <us-radial-bar-chart [data]="state().rings" [label]="state().closed"></us-radial-bar-chart>
        </article>
        <ul data-slot="activity-rings-trends">
          @for (t of state().trends; track t.id) {
            <li>
              <div><b>{{ t.label }}</b><small>{{ t.text }}</small></div>
              <us-sparkline [data]="t.data" [label]="t.label"></us-sparkline>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class ActivityRings {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly days = input.required<RingDay[]>()
  readonly day = input<string>()
  readonly dayChange = output<{ id: string }>()
  /** The class on <us-activity-rings>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createActivityRings({
    heading: undefined,
    subheading: undefined,
    days: [] as RingDay[],
    day: undefined,
    onDayChange: (event) => this.dayChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setDay(this.day()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="activity-rings"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'activity-rings', controller: this.controller, agent: {'actions':{'pick':'Look at one day: pass its id from state.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

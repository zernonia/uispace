// Generated from registry/dashboard-activity/dashboard-activity.spec.mjs: edit the spec, then run `pnpm generate`.
// A live activity feed: while Live is on, new events slide in at the top and the counters tick up; pausing holds it still.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createDashboardActivity, type Activity } from '@uispace/core/blocks/dashboard-activity'

@Component({
  selector: 'us-dashboard-activity',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-activity" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.data-live]="state().live ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="dashboard-activity-card">
        <header data-slot="dashboard-activity-head">
          <h2>{{ state().heading }}</h2>
          <button type="button" data-slot="dashboard-activity-live" [attr.aria-pressed]="state().live ? 'true' : 'false'" (click)="controller.toggle()"><i aria-hidden="true"></i>Live</button>
        </header>
        <dl data-slot="dashboard-activity-stats">
          @for (s of state().stats; track s.id) {
            <div [attr.data-kind]="s.id"><dt>{{ s.label }}</dt><dd>{{ s.n }}</dd></div>
          }
        </dl>
        <ul data-slot="dashboard-activity-feed" aria-live="polite">
          @for (a of state().items; track a.id) {
            <li data-slot="dashboard-activity-item" [attr.data-kind]="a.kind" [attr.data-fresh]="a.fresh ? '' : undefined" [style.--i]="a.i">
              <span data-slot="dashboard-activity-avatar" aria-hidden="true">
                @if (a.avatar) {
                  <img data-slot="dashboard-activity-image" alt draggable="false" decoding="async" [attr.src]="a.avatar" />
                }
                {{ a.initials }}
              </span>
              <p><b>{{ a.who }}</b> {{ a.action }} <b>{{ a.target }}</b></p>
              <small>{{ a.time }}</small>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class DashboardActivity {
  readonly heading = input<string>()
  readonly items = input.required<Activity[]>()
  readonly incoming = input<Omit<Activity, 'id' | 'time'>[]>()
  readonly interval = input<number>()

  /** The class on <us-dashboard-activity>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createDashboardActivity({
    heading: undefined,
    items: [] as Activity[],
    incoming: undefined,
    interval: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setIncoming(this.incoming()))
    effect(() => this.controller.setInterval(this.interval()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-activity"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-activity', controller: this.controller, agent: {'actions':{'toggle':'Pause the live feed, or start it again.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

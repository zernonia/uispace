// Generated from registry/habit-tracker/habit-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHabitTracker, type Habit } from '@uispace/core/blocks/habit-tracker'
import { ProgressRing } from './progress-ring'
import { Sparkline } from './sparkline'

@Component({
  selector: 'us-habit-tracker',
  imports: [ProgressRing, Sparkline],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="habit-tracker" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="habit-tracker-grid">
        <div data-slot="habit-tracker-ring">
          <us-progress-ring [value]="state().percent"></us-progress-ring>
          <b aria-live="polite">{{ state().summary }}</b>
        </div>
        <ul data-slot="habit-tracker-list">
          @for (h of state().habits; track h.id) {
            <li>
              <div data-slot="habit-tracker-name">
                <span aria-hidden="true">{{ h.icon }}</span>
                <b>{{ h.label }}</b>
                <small>{{ h.streak }}</small>
              </div>
              <div data-slot="habit-tracker-days" role="group" [attr.aria-label]="h.label">
                @for (c of h.cells; track c.id) {
                  <button type="button" role="checkbox" [attr.aria-checked]="c.on ? 'true' : 'false'" [attr.aria-label]="c.label" (click)="controller.toggle(c.id)">{{ c.d }}</button>
                }
              </div>
              <us-sparkline [data]="h.history" [label]="h.label"></us-sparkline>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class HabitTracker {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly habits = input.required<Habit[]>()
  readonly days = input<string[]>()
  readonly toggle = output<{ id: string; day: number; done: boolean }>()
  /** The class on <us-habit-tracker>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHabitTracker({
    heading: undefined,
    subheading: undefined,
    habits: [] as Habit[],
    days: undefined,
    onToggle: (event) => this.toggle.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setHabits(this.habits()))
    effect(() => this.controller.setDays(this.days()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="habit-tracker"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'habit-tracker', controller: this.controller, agent: {'actions':{'toggle':'Tick or untick a habit on a day: pass \'habitId:dayIndex\', like \'read:2\' (days count from 0).'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

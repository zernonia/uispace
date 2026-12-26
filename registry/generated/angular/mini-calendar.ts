// Generated from registry/mini-calendar/mini-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A week strip: step a week at a time with the days sliding across, pick a day; today is marked.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createMiniCalendar } from '@uispace/core/mini-calendar'

@Component({
  selector: 'us-mini-calendar',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="mini-calendar" data-us [attr.class]="hostClass()">
      <div data-slot="mini-calendar-head">
        <span data-slot="mini-calendar-month" aria-live="polite">{{ state().month }}</span>
        <div data-slot="mini-calendar-nav">
          <button type="button" data-slot="mini-calendar-prev" aria-label="Previous week" (click)="controller.previous()">‹</button>
          <button type="button" data-slot="mini-calendar-today" (click)="controller.today()">Today</button>
          <button type="button" data-slot="mini-calendar-next" aria-label="Next week" (click)="controller.next()">›</button>
        </div>
      </div>
      <div data-slot="mini-calendar-days">
        @for (day of state().days; track day.iso) {
          <button type="button" data-slot="mini-calendar-day" [attr.data-iso]="day.iso" [attr.aria-pressed]="day.selected ? 'true' : 'false'" [attr.data-today]="day.today ? '' : undefined" (click)="controller.select(day.iso)">
            <span data-slot="mini-calendar-weekday" aria-hidden="true">{{ day.weekday }}</span>
            <span data-slot="mini-calendar-date" aria-hidden="true">{{ day.day }}</span>
            <span data-slot="sr-only">{{ day.label }}</span>
          </button>
        }
      </div>
    </div>
  `,
})
export class MiniCalendar {
  readonly value = input<string>()
  readonly locale = input<string>()
  readonly valueChange = output<{ value: string }>()
  /** The class on <us-mini-calendar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createMiniCalendar({
    value: undefined,
    locale: undefined,
    onValueChange: (event) => this.valueChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setLocale(this.locale()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="mini-calendar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'mini-calendar', controller: this.controller, agent: {'actions':{'previous':'Go back a week.','next':'Go forward a week.','today':'Jump to today.','select':'Pick a day: pass the date as YYYY-MM-DD.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

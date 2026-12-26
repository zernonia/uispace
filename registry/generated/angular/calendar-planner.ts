// Generated from registry/calendar-planner/calendar-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A planner: a week calendar beside the day’s agenda; picking a day shows its events.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createCalendarPlanner, type AgendaEvent } from '@uispace/core/blocks/calendar-planner'
import { MiniCalendar } from './mini-calendar'
import { Agenda } from './agenda'

@Component({
  selector: 'us-calendar-planner',
  imports: [MiniCalendar, Agenda],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="calendar-planner" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="calendar-planner-grid">
        <article data-slot="block-panel" data-panel="calendar">
          <header data-slot="block-panel-head"><h3>This week</h3></header>
          <us-mini-calendar [value]="state().value" (valueChange)="controller.pick($event.value)"></us-mini-calendar>
          <ul data-slot="calendar-planner-busy">
            @for (d of state().busy; track d.id) {
              <li>
                <button type="button" [attr.aria-current]="d.on ? 'date' : undefined" (click)="controller.pick(d.id)">{{ d.label }}<b>{{ d.count }}</b></button>
              </li>
            }
          </ul>
        </article>
        <us-agenda [events]="state().events" [day]="state().day" [from]="state().from" [to]="state().to"></us-agenda>
      </div>
    </section>
  `,
})
export class CalendarPlanner {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly days = input.required<Record<string, AgendaEvent[]>>()
  readonly value = input<string>()
  readonly from = input<number>()
  readonly to = input<number>()
  readonly select = output<{ date: string }>()
  /** The class on <us-calendar-planner>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createCalendarPlanner({
    heading: undefined,
    subheading: undefined,
    days: undefined as unknown as Record<string, AgendaEvent[]>,
    value: undefined,
    from: undefined,
    to: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setValue(this.value()))
    effect(() => this.controller.setFrom(this.from()))
    effect(() => this.controller.setTo(this.to()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="calendar-planner"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'calendar-planner', controller: this.controller, agent: {'actions':{'pick':'Show a day’s events: pass the date as YYYY-MM-DD.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

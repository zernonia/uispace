// Generated from registry/event-calendar/event-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A month, a week or a day of events. Drag one to move it, pull its edge to stretch it, draw on the empty hours to add one, or do it all from the keyboard.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createEventCalendar, type CalendarItem, type CalendarView, type CalendarChange } from '@uispace/core/event-calendar'

import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/angular/segmented-control'

@Component({
  selector: 'us-event-calendar',
  imports: [SegmentedControl, SegmentedControlIndicator, SegmentedControlItem],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="event-calendar" data-us [attr.data-view]="state().view" [attr.data-dragging]="state().dragging ? '' : undefined" [attr.aria-label]="state().title" [attr.class]="hostClass()" [style.--cols]="state().cols" [style.--weeks]="state().weeks" [style.--span]="state().span">
      <header data-slot="event-calendar-bar">
        <h3 data-slot="event-calendar-title" aria-live="polite">{{ state().title }}</h3>
        <div data-slot="event-calendar-nav">
          <button type="button" data-slot="event-calendar-step" [attr.aria-label]="'Previous ' + state().unit" (click)="controller.go(-1)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"></path></svg>
          </button>
          <button type="button" data-slot="event-calendar-today" (click)="controller.go(0)">Today</button>
          <button type="button" data-slot="event-calendar-step" [attr.aria-label]="'Next ' + state().unit" (click)="controller.go(1)">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"></path></svg>
          </button>
        </div>
        <div uiSegmentedControl [value]="state().view" data-part="event-calendar-views" aria-label="View" (valueChange)="controller.show($any($event))">
          <span uiSegmentedControlIndicator></span>
          @for (v of state().views; track v.id) {
            <button uiSegmentedControlItem [value]="v.id">{{ v.label }}</button>
          }
        </div>
      </header>
      <div data-slot="event-calendar-heads">
        @for (h of state().heads; track h.id) {
          <div data-slot="event-calendar-head" [attr.data-today]="h.today ? '' : undefined">
            <span>{{ h.name }}</span>
            @if (h.num) {
              <button type="button" data-slot="event-calendar-num" [attr.aria-label]="'Open ' + h.aria" (click)="controller.openDay(h.id)">{{ h.num }}</button>
            }
          </div>
        }
      </div>
      @if (state().strip) {
        <div data-slot="event-calendar-strip" [style.--rows]="state().stripRows">
          <span data-slot="event-calendar-strip-label">All day</span>
          <div data-slot="event-calendar-strip-lane">
            @for (s of state().strips; track s.key) {
              <button type="button" data-slot="event-calendar-whole" [attr.aria-label]="s.aria" [attr.data-picked]="s.picked ? '' : undefined" (click)="controller.pick(s.id)" [style.--c]="s.color" [style.--x]="s.x" [style.--w]="s.w" [style.--row]="s.row">{{ s.title }}</button>
            }
          </div>
        </div>
      }
      <div data-slot="event-calendar-body">
        @if (state().timed) {
          <div data-slot="event-calendar-hours" aria-hidden="true">
            @for (t of state().hours; track t.id) {
              <span>{{ t.label }}</span>
            }
          </div>
        }
        <div data-slot="event-calendar-sheet">
          <div data-slot="event-calendar-cells">
            @for (d of state().cells; track d.id) {
              <div data-slot="event-calendar-cell" [attr.data-today]="d.today ? '' : undefined" [attr.data-off]="d.off ? '' : undefined" [attr.data-rest]="d.rest ? '' : undefined">
                @if (d.num) {
                  <button type="button" data-slot="event-calendar-num" [attr.aria-label]="'Open ' + d.aria" (click)="controller.openDay(d.id)">{{ d.num }}</button>
                }
              </div>
            }
          </div>
          @if (state().line) {
            <div data-slot="event-calendar-now" aria-hidden="true" [style.--x]="state().line?.x" [style.--y]="state().line?.y" [style.--w]="state().line?.w"><span>{{ state().line?.label }}</span></div>
          }
          @for (e of state().boxes; track e.key) {
            <div data-slot="event-calendar-event" [attr.data-id]="e.id" [attr.data-whole]="e.whole ? '' : undefined" [attr.data-small]="e.small ? '' : undefined" [attr.data-first]="e.first ? '' : undefined" [attr.data-last]="e.last ? '' : undefined" [attr.data-picked]="e.picked ? '' : undefined" [attr.data-dragging]="e.dragging ? '' : undefined" [attr.data-fixed]="e.fixed ? '' : undefined" [style.--c]="e.color" [style.--x]="e.x" [style.--y]="e.y" [style.--w]="e.w" [style.--h]="e.h" [style.--z]="e.z">
              <button type="button" data-slot="event-calendar-press" [attr.aria-label]="e.aria" [attr.aria-pressed]="e.picked ? 'true' : 'false'">
                <b>{{ e.title }}</b>
                @if (e.time) {
                  <small>{{ e.time }}</small>
                }
                @if (e.place) {
                  <small>{{ e.place }}</small>
                }
              </button>
              @if (e.naming) {
                <input data-slot="event-calendar-name" type="text" placeholder="New event" aria-label="Event title" autocomplete="off" />
              }
              @if (state().timed && !e.fixed) {
                <span data-slot="event-calendar-edge" data-edge="start" aria-hidden="true"></span>
              }
              @if (state().timed && !e.fixed) {
                <span data-slot="event-calendar-edge" data-edge="end" aria-hidden="true"></span>
              }
            </div>
          }
          @for (m of state().more; track m.id) {
            <button type="button" data-slot="event-calendar-more" [attr.aria-label]="m.aria" (click)="controller.openDay(m.day)" [style.--x]="m.x" [style.--y]="m.y">{{ m.label }}</button>
          }
        </div>
      </div>
      <p data-slot="sr-only" aria-live="polite">{{ state().said }}</p>
    </section>
  `,
})
export class EventCalendar {
  readonly items = input.required<CalendarItem[]>()
  readonly period = input<CalendarView>()
  readonly date = input<string>()
  readonly now = input<string>()
  readonly from = input<number>()
  readonly to = input<number>()
  readonly step = input<number>()
  readonly weekStart = input<number>()
  readonly itemsChange = output<{ items: CalendarItem[]; item: CalendarItem; change: CalendarChange }>()
  readonly pick = output<{ item: CalendarItem }>()
  readonly periodChange = output<{ period: CalendarView; date: string }>()
  /** The class on <us-event-calendar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createEventCalendar({
    items: [] as CalendarItem[],
    period: undefined,
    date: undefined,
    now: undefined,
    from: undefined,
    to: undefined,
    step: undefined,
    weekStart: undefined,
    onItemsChange: (event) => this.itemsChange.emit(event),
    onPick: (event) => this.pick.emit(event),
    onPeriodChange: (event) => this.periodChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setItems(this.items()))
    effect(() => this.controller.setPeriod(this.period()))
    effect(() => this.controller.setDate(this.date()))
    effect(() => this.controller.setNow(this.now()))
    effect(() => this.controller.setFrom(this.from()))
    effect(() => this.controller.setTo(this.to()))
    effect(() => this.controller.setStep(this.step()))
    effect(() => this.controller.setWeekStart(this.weekStart()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="event-calendar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'event-calendar', controller: this.controller, agent: {'actions':{'show':'Change the view: pass \'day\', \'week\' or \'month\'.','go':'Forward or back by what is shown: pass 1 or -1; 0 goes to today.','openDay':'Open one day: pass its date, \'YYYY-MM-DD\'.','pick':'Pick an event: pass its id.','add':'Add an event: pass a title, a start and an end (\'YYYY-MM-DDTHH:MM\').','moveTo':'Move an event: pass its id and the new start. It keeps its length.','rename':'Rename an event: pass its id and the title.','remove':'Remove an event: pass its id.'},'confirm':{'remove':'Remove this event from the calendar?'},'live':['line']} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

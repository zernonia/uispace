// Generated from registry/hero-calendar/hero-calendar.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a week that defends itself: send it a meeting, or drag one onto a focus block, and the meeting springs to the nearest free time. One email field sits beside the promise.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroCalendar, type CalendarEvent, type CalendarInvite } from '@uispace/core/blocks/hero-calendar'

@Component({
  selector: 'us-hero-calendar',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-calendar" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <div data-slot="hero-calendar-copy">
        <h1>{{ state().heading }}</h1>
        <div data-slot="hero-calendar-side">
          @if (state().subheading) {
            <p>{{ state().subheading }}</p>
          }
          @if (!state().joined) {
            <form data-slot="hero-calendar-form" novalidate>
              <input data-slot="hero-calendar-input" type="email" name="email" autocomplete="email" aria-label="Email address" [attr.placeholder]="state().placeholder" [attr.aria-invalid]="state().error ? 'true' : undefined" />
              <button type="submit" data-slot="button" data-variant="solid" data-size="lg">{{ state().button }}</button>
            </form>
          } @else {
            <p data-slot="hero-calendar-done" role="status">{{ state().thanks }}</p>
          }
          <p data-slot="hero-calendar-note" aria-live="polite" [attr.data-error]="state().error ? '' : undefined">{{ state().error || state().note }}</p>
        </div>
      </div>
      <div data-slot="hero-calendar-week">
        <div data-slot="hero-calendar-bar">
          <p role="status">{{ state().news || state().hint }}</p>
          @if (state().invite) {
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" [disabled]="state().busy" (click)="controller.receive()">{{ state().invite }}</button>
          }
        </div>
        <div data-slot="hero-calendar-days" aria-hidden="true" [style.--cols]="state().cols">
          @for (d of state().days; track d.id) {
            <span>{{ d.label }}</span>
          }
        </div>
        <div data-slot="hero-calendar-body" [style.--cols]="state().cols" [style.--rows]="state().rows">
          <div data-slot="hero-calendar-hours" aria-hidden="true">
            @for (h of state().hours; track h.id) {
              <span>{{ h.label }}</span>
            }
          </div>
          <ul data-slot="hero-calendar-list" aria-label="This week">
            @for (e of state().events; track e.id) {
              <li data-slot="hero-calendar-event" [attr.data-id]="e.id" [attr.data-kind]="e.kind" [attr.data-guard]="e.guard ? '' : undefined" [attr.data-dragging]="e.dragging ? '' : undefined" [attr.data-guest]="e.guest ? '' : undefined" [attr.data-short]="e.short ? '' : undefined" [style.--d]="e.d" [style.--s]="e.s" [style.--l]="e.l">
                <div>
                  <b>{{ e.title }}</b>
                  <small aria-hidden="true">{{ e.when }}</small>
                  <span data-slot="sr-only">{{ e.spoken }}</span>
                  @if (e.who) {
                    <small data-slot="hero-calendar-who">{{ e.who }}</small>
                  }
                </div>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class HeroCalendar {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly placeholder = input<string>()
  readonly button = input<string>()
  readonly note = input<string>()
  readonly done = input<string>()
  readonly days = input.required<string[]>()
  readonly from = input<number>()
  readonly to = input<number>()
  readonly events = input.required<CalendarEvent[]>()
  readonly invites = input<CalendarInvite[]>()
  readonly invite = input<string>()
  readonly hint = input<string>()
  readonly moved = input<string>()
  readonly subscribe = output<{ email: string }>()
  readonly move = output<{ id: string; day: number; start: number }>()
  /** The class on <us-hero-calendar>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroCalendar({
    heading: undefined as unknown as string,
    subheading: undefined,
    placeholder: undefined,
    button: undefined,
    note: undefined,
    done: undefined,
    days: [] as string[],
    from: undefined,
    to: undefined,
    events: [] as CalendarEvent[],
    invites: undefined,
    invite: undefined,
    hint: undefined,
    moved: undefined,
    onSubscribe: (event) => this.subscribe.emit(event),
    onMove: (event) => this.move.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setPlaceholder(this.placeholder()))
    effect(() => this.controller.setButton(this.button()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setDone(this.done()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setFrom(this.from()))
    effect(() => this.controller.setTo(this.to()))
    effect(() => this.controller.setEvents(this.events()))
    effect(() => this.controller.setInvites(this.invites()))
    effect(() => this.controller.setInvite(this.invite()))
    effect(() => this.controller.setHint(this.hint()))
    effect(() => this.controller.setMoved(this.moved()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-calendar"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-calendar', controller: this.controller, agent: {'actions':{'receive':'Send the calendar a meeting and watch where it puts it.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

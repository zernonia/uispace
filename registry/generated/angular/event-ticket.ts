// Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
// An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createEventTicket } from '@uispace/core/event-ticket'

@Component({
  selector: 'us-event-ticket',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="event-ticket" data-us [attr.data-torn]="state().torn ? '' : undefined" [attr.class]="hostClass()" [style.--hue]="state().hue">
      <div data-slot="event-ticket-card">
        <div data-slot="event-ticket-main">
          <small data-slot="event-ticket-kicker">Admit one</small>
          <h3>{{ state().event }}</h3>
          <dl>
            <div><dt>Date</dt><dd>{{ state().date }}</dd></div>
            <div><dt>Venue</dt><dd>{{ state().venue }}</dd></div>
            @if (state().seat) {
              <div><dt>Seat</dt><dd>{{ state().seat }}</dd></div>
            }
            @if (state().holder) {
              <div><dt>Name</dt><dd>{{ state().holder }}</dd></div>
            }
          </dl>
        </div>
        <div data-slot="event-ticket-stub">
          <span data-slot="event-ticket-code" aria-hidden="true">
            @for (c of state().cells; track c.id) {
              <i [attr.data-on]="c.on ? '' : undefined"></i>
            }
          </span>
          <small>{{ state().code }}</small>
        </div>
      </div>
      <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.tear()">{{ state().action }}</button>
    </div>
  `,
})
export class EventTicket {
  readonly event = input.required<string>()
  readonly date = input.required<string>()
  readonly venue = input.required<string>()
  readonly seat = input<string>()
  readonly holder = input<string>()
  readonly code = input.required<string>()
  readonly hue = input<number>()
  readonly tear = output<{ code: string }>()
  /** The class on <us-event-ticket>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createEventTicket({
    event: undefined as unknown as string,
    date: undefined as unknown as string,
    venue: undefined as unknown as string,
    seat: undefined,
    holder: undefined,
    code: undefined as unknown as string,
    hue: undefined,
    onTear: (event) => this.tear.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setEvent(this.event()))
    effect(() => this.controller.setDate(this.date()))
    effect(() => this.controller.setVenue(this.venue()))
    effect(() => this.controller.setSeat(this.seat()))
    effect(() => this.controller.setHolder(this.holder()))
    effect(() => this.controller.setCode(this.code()))
    effect(() => this.controller.setHue(this.hue()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="event-ticket"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'event-ticket', controller: this.controller, agent: {'actions':{'tear':'Tear the stub off the ticket.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

// Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-events-list',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="events-list" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <header data-slot="block-head">
        <h2>{{ state().heading }}</h2>
        <p>{{ state().subheading }}</p>
      </header>
      @if (state().filters) {
        <div uiRadioGroup [value]="state().filterPick" data-part="events-list-chips" data-variant="chips" aria-label="Where" (valueChange)="controller.filter($any($event))">
          @for (c of state().chips; track c.id) {
            <button uiRadio [value]="c.id">{{ c.label }}</button>
          }
        </div>
      }
      <div data-slot="events-list-body">
        @for (g of state().groups; track g.id) {
          <section data-slot="events-list-month">
            <h3>{{ g.label }}</h3>
            <ul>
              @for (e of g.items; track e.id) {
                <li data-slot="events-list-event" [style.--hue]="e.hue" [style.--i]="e.i">
                  <div data-slot="events-list-date" aria-hidden="true"><small>{{ e.month }}</small><b>{{ e.day }}</b></div>
                  <div data-slot="events-list-what">
                    <b>{{ e.title }}</b>
                    <small>
                      {{ e.month }}

                      {{ e.day }}
                       · 
                      {{ e.time }}
                       · 
                      <span [attr.data-online]="e.online ? '' : undefined">{{ e.where }}</span>
                    </small>
                  </div>
                  @if (e.seats) {
                    <span data-slot="events-list-seats" [attr.data-low]="e.low ? '' : undefined">{{ e.seats }}</span>
                  }
                  <button type="button" data-slot="events-list-rsvp" [attr.aria-pressed]="e.going ? 'true' : 'false'" [disabled]="e.full" (click)="controller.rsvp(e.id)">{{ e.label }}</button>
                </li>
              }
            </ul>
          </section>
        }
        @if (state().empty) {
          <p data-slot="events-list-empty">Nothing here yet. Check back soon.</p>
        }
      </div>
    </section>
  `,
})
export class EventsList {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly events = input.required<EventItem[]>()
  readonly button = input<string>()
  readonly joined = input<string>()
  readonly rsvp = output<{ id: string; going: boolean }>()
  /** The class on <us-events-list>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createEventsList({
    heading: undefined as unknown as string,
    subheading: undefined,
    events: [] as EventItem[],
    button: undefined,
    joined: undefined,
    onRsvp: (event) => this.rsvp.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setEvents(this.events()))
    effect(() => this.controller.setButton(this.button()))
    effect(() => this.controller.setJoined(this.joined()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="events-list"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'events-list', controller: this.controller, agent: {'actions':{'filter':'Show \'all\', \'online\' or \'person\' (in person) events.','rsvp':'RSVP to an event, or take it back: pass the event id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

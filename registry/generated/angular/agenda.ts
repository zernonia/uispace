// Generated from registry/agenda/agenda.spec.mjs: edit the spec, then run `pnpm generate`.
// A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createAgenda, type AgendaEvent } from '@uispace/core/agenda'

@Component({
  selector: 'us-agenda',
  host: { style: 'display: contents' },
  template: `
    <section data-slot="agenda" data-us [attr.class]="hostClass()">
      <header data-slot="agenda-head">
        <h3>{{ state().day }}</h3>
        <small>{{ state().count }}</small>
      </header>
      <div data-slot="agenda-grid">
        @for (h of state().hours; track h.id) {
          <span data-slot="agenda-hour" [style.--top]="h.top">{{ h.label }}</span>
        }
        @if (state().hasNow) {
          <span data-slot="agenda-now" aria-hidden="true" [style.--top]="state().now"><i>{{ state().nowLabel }}</i></span>
        }
        @for (e of state().events; track e.id) {
          <button type="button" data-slot="agenda-event" [attr.data-tone]="e.tone" [attr.aria-pressed]="e.on ? 'true' : 'false'" (click)="controller.select(e.id)" [style.--top]="e.top" [style.--h]="e.height" [style.--i]="e.i">
            <b>{{ e.title }}</b>
            <small>
              {{ e.time }}
              @if (e.where) {
                 · 
                {{ e.where }}
              }
            </small>
          </button>
        }
      </div>
    </section>
  `,
})
export class Agenda {
  readonly events = input.required<AgendaEvent[]>()
  readonly day = input<string>()
  readonly from = input<number>()
  readonly to = input<number>()
  readonly now = input<string>()
  readonly select = output<{ id: string }>()
  /** The class on <us-agenda>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createAgenda({
    events: [] as AgendaEvent[],
    day: undefined,
    from: undefined,
    to: undefined,
    now: undefined,
    onSelect: (event) => this.select.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setEvents(this.events()))
    effect(() => this.controller.setDay(this.day()))
    effect(() => this.controller.setFrom(this.from()))
    effect(() => this.controller.setTo(this.to()))
    effect(() => this.controller.setNow(this.now()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="agenda"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'agenda', controller: this.controller, agent: {'actions':{'select':'Lift an event to show its details: pass the event id.'}} })
      el.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

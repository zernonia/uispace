// Generated from registry/hero-booking/hero-booking.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero that books: a full-width photo with the promise on it and, across its foot, what, when and a button that says exactly what you are booking and for how much.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createHeroBooking, type BookingChoice, type BookingDay } from '@uispace/core/blocks/hero-booking'

import { Radio, RadioGroup } from '@ui-sdk/angular/radio'

@Component({
  selector: 'us-hero-booking',
  imports: [Radio, RadioGroup],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="hero-booking" data-block data-us [attr.data-ink]="state().ink" [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      <img data-slot="hero-booking-image" draggable="false" decoding="async" [attr.src]="state().image" [attr.alt]="state().alt" />
      <div data-slot="hero-booking-layout">
        <div data-slot="hero-booking-copy">
          <h1>{{ state().heading }}</h1>
          @if (state().subheading) {
            <p>{{ state().subheading }}</p>
          }
          @if (state().note) {
            <p data-slot="hero-booking-note">{{ state().note }}</p>
          }
        </div>
        <div data-slot="hero-booking-bar">
          <div data-slot="hero-booking-field">
            <b>{{ state().choicesLabel }}</b>
            <div uiRadioGroup [value]="state().choice" data-variant="tiles" data-part="hero-booking-choices" [attr.aria-label]="state().choicesLabel" (valueChange)="controller.choose($any($event))">
              @for (c of state().choices; track c.id) {
                <button uiRadio [value]="c.id">
                  <span>
                    <strong>{{ c.label }}</strong>
                    @if (c.text) {
                      <small>{{ c.text }}</small>
                    }
                  </span>
                </button>
              }
            </div>
          </div>
          <div data-slot="hero-booking-field">
            <b>{{ state().daysLabel }}</b>
            <div uiRadioGroup [value]="state().day" data-variant="tiles" data-part="hero-booking-days" [attr.aria-label]="state().daysLabel" (valueChange)="controller.pick($any($event))">
              @for (d of state().days; track d.id) {
                <button uiRadio [value]="d.id" [disabled]="d.full">
                  <span>
                    <strong>{{ d.label }}</strong>
                    @if (d.detail) {
                      <small>{{ d.detail }}</small>
                    }
                    @if (d.left) {
                      <small [attr.data-low]="d.low ? '' : undefined">{{ d.left }}</small>
                    }
                  </span>
                </button>
              }
            </div>
          </div>
          <div data-slot="hero-booking-go">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Book this?" [disabled]="state().none" (click)="controller.book()">
              <span>{{ state().action }}</span>
              @if (state().price) {
                <span data-slot="hero-booking-price">{{ state().price }}</span>
              }
            </button>
            <p role="status">{{ state().thanks }}</p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroBooking {
  readonly heading = input.required<string>()
  readonly subheading = input<string>()
  readonly image = input.required<string>()
  readonly alt = input<string>()
  readonly ink = input<'light' | 'dark'>()
  readonly note = input<string>()
  readonly choices = input.required<BookingChoice[]>()
  readonly choicesLabel = input<string>()
  readonly days = input.required<BookingDay[]>()
  readonly daysLabel = input<string>()
  readonly cta = input<string>()
  readonly currency = input<string>()
  readonly done = input<string>()
  readonly book = output<{ choice: string; day: string; price: number }>()
  /** The class on <us-hero-booking>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createHeroBooking({
    heading: undefined as unknown as string,
    subheading: undefined,
    image: undefined as unknown as string,
    alt: undefined,
    ink: undefined,
    note: undefined,
    choices: [] as BookingChoice[],
    choicesLabel: undefined,
    days: [] as BookingDay[],
    daysLabel: undefined,
    cta: undefined,
    currency: undefined,
    done: undefined,
    onBook: (event) => this.book.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setImage(this.image()))
    effect(() => this.controller.setAlt(this.alt()))
    effect(() => this.controller.setInk(this.ink()))
    effect(() => this.controller.setNote(this.note()))
    effect(() => this.controller.setChoices(this.choices()))
    effect(() => this.controller.setChoicesLabel(this.choicesLabel()))
    effect(() => this.controller.setDays(this.days()))
    effect(() => this.controller.setDaysLabel(this.daysLabel()))
    effect(() => this.controller.setCta(this.cta()))
    effect(() => this.controller.setCurrency(this.currency()))
    effect(() => this.controller.setDone(this.done()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="hero-booking"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'hero-booking', controller: this.controller, agent: {'actions':{'choose':'Choose what to book: pass the choice’s id.','pick':'Choose the day: pass its id.','book':'Book what is chosen.'},'confirm':{'book':'Book this?'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

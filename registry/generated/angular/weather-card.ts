// Generated from registry/weather-card/weather-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createWeatherCard, type Sky, type WeatherHour } from '@uispace/core/weather-card'

@Component({
  selector: 'us-weather-card',
  host: { style: 'display: contents' },
  template: `
    <article data-slot="weather-card" data-us [attr.data-sky]="state().sky" [attr.class]="hostClass()">
      <div data-slot="weather-card-sky" aria-hidden="true">
        <span data-slot="weather-card-sun"></span>
        <span data-slot="weather-card-cloud"></span>
        @for (d of state().drops; track d.id) {
          <i data-slot="weather-card-drop" [style.--i]="d.i"></i>
        }
      </div>
      <header data-slot="weather-card-head">
        <div><h3>{{ state().city }}</h3><p>{{ state().condition }}</p></div>
        <div data-slot="weather-card-unit" role="group" aria-label="Unit">
          <button type="button" [attr.aria-pressed]="state().c ? 'true' : 'false'" (click)="controller.setUnitTo('c')">°C</button>
          <button type="button" [attr.aria-pressed]="state().f ? 'true' : 'false'" (click)="controller.setUnitTo('f')">°F</button>
        </div>
      </header>
      <p data-slot="weather-card-temp">{{ state().temp }}</p>
      <p data-slot="weather-card-range">{{ state().range }}</p>
      <ol data-slot="weather-card-hours">
        @for (h of state().hours; track h.id) {
          <li [attr.data-sky]="h.sky" [style.--warmth]="h.warmth" [style.--i]="h.i">
            <small>{{ h.time }}</small>
            <span data-slot="weather-card-glyph" aria-hidden="true"></span>
            <span data-slot="weather-card-bar" aria-hidden="true"></span>
            <b>{{ h.temp }}</b>
          </li>
        }
      </ol>
    </article>
  `,
})
export class WeatherCard {
  readonly city = input.required<string>()
  readonly temp = input.required<number>()
  readonly sky = input.required<Sky>()
  readonly high = input.required<number>()
  readonly low = input.required<number>()
  readonly hours = input<WeatherHour[]>()
  readonly unit = input<'c' | 'f'>()

  /** The class on <us-weather-card>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createWeatherCard({
    city: undefined as unknown as string,
    temp: undefined as unknown as number,
    sky: undefined as unknown as Sky,
    high: undefined as unknown as number,
    low: undefined as unknown as number,
    hours: undefined,
    unit: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setCity(this.city()))
    effect(() => this.controller.setTemp(this.temp()))
    effect(() => this.controller.setSky(this.sky()))
    effect(() => this.controller.setHigh(this.high()))
    effect(() => this.controller.setLow(this.low()))
    effect(() => this.controller.setHours(this.hours()))
    effect(() => this.controller.setUnit(this.unit()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="weather-card"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'weather-card', controller: this.controller })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

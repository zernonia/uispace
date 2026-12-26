// Generated from registry/weather-board/weather-board.spec.mjs: edit the spec, then run `pnpm generate`.
// Weather for a few cities: pick one for its weather card and a chart of the hours ahead.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { createWeatherBoard, type CityWeather } from '@uispace/core/blocks/weather-board'
import { PillTabs } from './pill-tabs'
import { WeatherCard } from './weather-card'
import { LineChart } from './line-chart'

@Component({
  selector: 'us-weather-board',
  imports: [PillTabs, WeatherCard, LineChart],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="weather-board" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <us-pill-tabs [items]="state().tabs" [value]="state().cityId" (change)="controller.city($event.item.id)"></us-pill-tabs>
      <div data-slot="weather-board-grid">
        <us-weather-card [city]="state().city" [temp]="state().temp" [sky]="state().sky" [high]="state().high" [low]="state().low" [hours]="state().hours" [unit]="state().unit"></us-weather-card>
        <article data-slot="block-panel" data-panel="hours">
          <header data-slot="block-panel-head"><h3>Next hours</h3></header>
          <us-line-chart [data]="state().temps"></us-line-chart>
          <p data-slot="block-note">{{ state().summary }}</p>
        </article>
      </div>
    </section>
  `,
})
export class WeatherBoard {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly cities = input.required<CityWeather[]>()
  readonly unit = input<'c' | 'f'>()
  readonly city = input<string>()
  readonly cityChange = output<{ id: string }>()
  /** The class on <us-weather-board>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createWeatherBoard({
    heading: undefined,
    subheading: undefined,
    cities: [] as CityWeather[],
    unit: undefined,
    city: undefined,
    onCityChange: (event) => this.cityChange.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setCities(this.cities()))
    effect(() => this.controller.setUnit(this.unit()))
    effect(() => this.controller.setCity(this.city()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="weather-board"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'weather-board', controller: this.controller, agent: {'actions':{'city':'Show a city’s weather: pass its id.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}

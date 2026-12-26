// Generated from registry/weather-card/weather-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createWeatherCard, type Sky, type WeatherHour } from '@uispace/core/weather-card'

export interface WeatherCardProps {
  city: string
  temp: number
  sky: Sky
  high: number
  low: number
  hours?: WeatherHour[]
  unit?: 'c' | 'f'

  /** Added to the root element's classes. */
  class?: string
}

export function WeatherCard(props: WeatherCardProps) {
  const controller = createWeatherCard({
    city: props.city,
    temp: props.temp,
    sky: props.sky,
    high: props.high,
    low: props.low,
    hours: props.hours,
    unit: props.unit,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['article']

  createEffect(() => props.city, (value) => controller.setCity(value))
  createEffect(() => props.temp, (value) => controller.setTemp(value))
  createEffect(() => props.sky, (value) => controller.setSky(value))
  createEffect(() => props.high, (value) => controller.setHigh(value))
  createEffect(() => props.low, (value) => controller.setLow(value))
  createEffect(() => props.hours, (value) => controller.setHours(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'weather-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <article data-slot="weather-card" data-us="" ref={root} data-sky={state().sky} class={props.class}>
      <div data-slot="weather-card-sky" aria-hidden="true">
        <span data-slot="weather-card-sun"></span>
        <span data-slot="weather-card-cloud"></span>
        <For each={state().drops} keyed={(d: any) => d.id}>
          {(d$: () => any) => (
            <i data-slot="weather-card-drop" style={{ '--i': d$().i }}></i>
          )}
        </For>
      </div>
      <header data-slot="weather-card-head">
        <div><h3>{state().city}</h3><p>{state().condition}</p></div>
        <div data-slot="weather-card-unit" role="group" aria-label="Unit">
          <button type="button" aria-pressed={state().c ? 'true' : 'false'} onClick={() => controller.setUnitTo('c')}>°C</button>
          <button type="button" aria-pressed={state().f ? 'true' : 'false'} onClick={() => controller.setUnitTo('f')}>°F</button>
        </div>
      </header>
      <p data-slot="weather-card-temp">{state().temp}</p>
      <p data-slot="weather-card-range">{state().range}</p>
      <ol data-slot="weather-card-hours">
        <For each={state().hours} keyed={(h: any) => h.id}>
          {(h$: () => any) => (
            <li data-sky={h$().sky} style={{ '--warmth': h$().warmth, '--i': h$().i }}>
              <small>{h$().time}</small>
              <span data-slot="weather-card-glyph" aria-hidden="true"></span>
              <span data-slot="weather-card-bar" aria-hidden="true"></span>
              <b>{h$().temp}</b>
            </li>
          )}
        </For>
      </ol>
    </article>
  )
}

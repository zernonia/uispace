// Generated from registry/weather-board/weather-board.spec.mjs: edit the spec, then run `pnpm generate`.
// Weather for a few cities: pick one for its weather card and a chart of the hours ahead.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createWeatherBoard, type CityWeather } from '@uispace/core/blocks/weather-board'
import { PillTabs } from './pill-tabs'
import { WeatherCard } from './weather-card'
import { LineChart } from './line-chart'

export interface WeatherBoardProps {
  heading?: string
  subheading?: string
  cities: CityWeather[]
  unit?: 'c' | 'f'
  city?: string
  onCityChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function WeatherBoard(props: WeatherBoardProps) {
  const controller = createWeatherBoard({
    heading: props.heading,
    subheading: props.subheading,
    cities: props.cities,
    unit: props.unit,
    city: props.city,
    onCityChange: (event) => props.onCityChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.cities, (value) => controller.setCities(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  createEffect(() => props.city, (value) => controller.setCity(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'weather-board', controller: controller, agent: {'actions':{'city':'Show a city’s weather: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="weather-board" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <PillTabs items={state().tabs} value={state().cityId} onChange={($event) => controller.city($event.item.id)} />
      <div data-slot="weather-board-grid">
        <WeatherCard city={state().city} temp={state().temp} sky={state().sky} high={state().high} low={state().low} hours={state().hours} unit={state().unit} />
        <article data-slot="block-panel" data-panel="hours">
          <header data-slot="block-panel-head"><h3>Next hours</h3></header>
          <LineChart data={state().temps} />
          <p data-slot="block-note">{state().summary}</p>
        </article>
      </div>
    </section>
  )
}

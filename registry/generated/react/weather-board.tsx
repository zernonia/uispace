'use client'
// Generated from registry/weather-board/weather-board.spec.mjs: edit the spec, then run `pnpm generate`.
// Weather for a few cities: pick one for its weather card and a chart of the hours ahead.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function WeatherBoard(props: WeatherBoardProps) {
  const [controller] = useState(() => createWeatherBoard({ heading: props.heading, subheading: props.subheading, cities: props.cities, unit: props.unit, city: props.city }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCityChange: props.onCityChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setCities(props.cities), [controller, props.cities])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => controller.setCity(props.city), [controller, props.city])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'weather-board', controller: controller, agent: {'actions':{'city':'Show a city’s weather: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="weather-board" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <PillTabs items={state.tabs} value={state.cityId} onChange={($event) => controller.city($event.item.id)} />
      <div data-slot="weather-board-grid">
        <WeatherCard city={state.city} temp={state.temp} sky={state.sky} high={state.high} low={state.low} hours={state.hours} unit={state.unit} />
        <article data-slot="block-panel" data-panel="hours">
          <header data-slot="block-panel-head"><h3>Next hours</h3></header>
          <LineChart data={state.temps} />
          <p data-slot="block-note">{state.summary}</p>
        </article>
      </div>
    </section>
  )
}

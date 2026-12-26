'use client'
// Generated from registry/weather-card/weather-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A weather card with an animated sky (turning sun, falling rain, drifting snow), the temperature in °C or °F, and the next hours with a bar for how warm each is.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function WeatherCard(props: WeatherCardProps) {
  const [controller] = useState(() => createWeatherCard({ city: props.city, temp: props.temp, sky: props.sky, high: props.high, low: props.low, hours: props.hours, unit: props.unit }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['article']>(null)

  useEffect(() => controller.setCity(props.city), [controller, props.city])
  useEffect(() => controller.setTemp(props.temp), [controller, props.temp])
  useEffect(() => controller.setSky(props.sky), [controller, props.sky])
  useEffect(() => controller.setHigh(props.high), [controller, props.high])
  useEffect(() => controller.setLow(props.low), [controller, props.low])
  useEffect(() => controller.setHours(props.hours), [controller, props.hours])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'weather-card', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <article data-slot="weather-card" data-us="" ref={root} data-sky={state.sky} className={props.className}>
      <div data-slot="weather-card-sky" aria-hidden="true">
        <span data-slot="weather-card-sun"></span>
        <span data-slot="weather-card-cloud"></span>
        {state.drops.map((d) => (
          <i key={d.id} data-slot="weather-card-drop" style={{ '--i': d.i } as CSSProperties}></i>
        ))}
      </div>
      <header data-slot="weather-card-head">
        <div><h3>{state.city}</h3><p>{state.condition}</p></div>
        <div data-slot="weather-card-unit" role="group" aria-label="Unit">
          <button type="button" aria-pressed={state.c ? 'true' : 'false'} onClick={() => controller.setUnitTo('c')}>°C</button>
          <button type="button" aria-pressed={state.f ? 'true' : 'false'} onClick={() => controller.setUnitTo('f')}>°F</button>
        </div>
      </header>
      <p data-slot="weather-card-temp">{state.temp}</p>
      <p data-slot="weather-card-range">{state.range}</p>
      <ol data-slot="weather-card-hours">
        {state.hours.map((h) => (
          <li key={h.id} data-sky={h.sky} style={{ '--warmth': h.warmth, '--i': h.i } as CSSProperties}>
            <small>{h.time}</small>
            <span data-slot="weather-card-glyph" aria-hidden="true"></span>
            <span data-slot="weather-card-bar" aria-hidden="true"></span>
            <b>{h.temp}</b>
          </li>
        ))}
      </ol>
    </article>
  )
}

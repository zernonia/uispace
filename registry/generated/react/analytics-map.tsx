'use client'
// Generated from registry/analytics-map/analytics-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createAnalyticsMap, type MapPoint, type GeoInput, type BarListItem, type DonutDatum, type VisitorFigure } from '@uispace/maps/blocks/analytics-map'
import { StatCard } from './stat-card'
import { DotMap } from './dot-map'
import { BarList } from './bar-list'
import { DonutChart } from './donut-chart'

export interface AnalyticsMapProps {
  heading?: string
  subheading?: string
  geo: GeoInput
  visitors: MapPoint[]
  countries?: BarListItem[]
  devices?: DonutDatum[]
  figures?: VisitorFigure[]
  live?: boolean
  onVisit?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AnalyticsMap(props: AnalyticsMapProps) {
  const [controller] = useState(() => createAnalyticsMap({ heading: props.heading, subheading: props.subheading, geo: props.geo, visitors: props.visitors, countries: props.countries, devices: props.devices, figures: props.figures, live: props.live }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onVisit: props.onVisit })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setVisitors(props.visitors), [controller, props.visitors])
  useEffect(() => controller.setCountries(props.countries), [controller, props.countries])
  useEffect(() => controller.setDevices(props.devices), [controller, props.devices])
  useEffect(() => controller.setFigures(props.figures), [controller, props.figures])
  useEffect(() => controller.setLive(props.live), [controller, props.live])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'analytics-map', controller: controller, agent: {'actions':{'visit':'Add one more visitor to the map (a demo of live traffic).'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="analytics-map" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <ul data-slot="analytics-map-figures">
        {state.figures.map((f) => (
          <li key={f.id}>
            <StatCard period="yesterday" label={f.label} value={f.value} previous={f.previous} points={f.points} />
          </li>
        ))}
      </ul>
      <div data-slot="analytics-map-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head">
            <h3>Visitors right now</h3>
            <span data-slot="analytics-map-live" data-on={state.live ? '' : undefined}><i aria-hidden="true"></i>{state.liveLabel}</span>
          </header>
          <DotMap label="Online" geo={state.geo} points={state.points} />
        </article>
        <div data-slot="analytics-map-side">
          <article data-slot="block-panel" data-panel="countries">
            <header data-slot="block-panel-head"><h3>Top countries</h3></header>
            <BarList valueLabel="Visitors" data={state.countries} limit={6} />
          </article>
          <article data-slot="block-panel" data-panel="devices">
            <header data-slot="block-panel-head"><h3>Devices</h3></header>
            <DonutChart label="Sessions" data={state.devices} />
          </article>
        </div>
      </div>
    </section>
  )
}

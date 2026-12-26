// Generated from registry/analytics-map/analytics-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function AnalyticsMap(props: AnalyticsMapProps) {
  const controller = createAnalyticsMap({
    heading: props.heading,
    subheading: props.subheading,
    geo: props.geo,
    visitors: props.visitors,
    countries: props.countries,
    devices: props.devices,
    figures: props.figures,
    live: props.live,
    onVisit: (event) => props.onVisit?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.visitors, (value) => controller.setVisitors(value))
  createEffect(() => props.countries, (value) => controller.setCountries(value))
  createEffect(() => props.devices, (value) => controller.setDevices(value))
  createEffect(() => props.figures, (value) => controller.setFigures(value))
  createEffect(() => props.live, (value) => controller.setLive(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'analytics-map', controller: controller, agent: {'actions':{'visit':'Add one more visitor to the map (a demo of live traffic).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="analytics-map" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <ul data-slot="analytics-map-figures">
        <For each={state().figures} keyed={(f: any) => f.id}>
          {(f$: () => any) => (
            <li>
              <StatCard period="yesterday" label={f$().label} value={f$().value} previous={f$().previous} points={f$().points} />
            </li>
          )}
        </For>
      </ul>
      <div data-slot="analytics-map-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head">
            <h3>Visitors right now</h3>
            <span data-slot="analytics-map-live" data-on={state().live ? '' : undefined}><i aria-hidden="true"></i>{state().liveLabel}</span>
          </header>
          <DotMap label="Online" geo={state().geo} points={state().points} />
        </article>
        <div data-slot="analytics-map-side">
          <article data-slot="block-panel" data-panel="countries">
            <header data-slot="block-panel-head"><h3>Top countries</h3></header>
            <BarList valueLabel="Visitors" data={state().countries} limit={6} />
          </article>
          <article data-slot="block-panel" data-panel="devices">
            <header data-slot="block-panel-head"><h3>Devices</h3></header>
            <DonutChart label="Sessions" data={state().devices} />
          </article>
        </div>
      </div>
    </section>
  )
}

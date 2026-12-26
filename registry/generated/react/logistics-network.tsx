'use client'
// Generated from registry/logistics-network/logistics-network.spec.mjs: edit the spec, then run `pnpm generate`.
// Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createLogisticsNetwork, type MapPoint, type MapFlow, type GeoInput, type NetworkFigure } from '@uispace/maps/blocks/logistics-network'
import { FlowMap } from './flow-map'
import { BarList } from './bar-list'

export interface LogisticsNetworkProps {
  heading?: string
  subheading?: string
  geo: GeoInput
  hubs: MapPoint[]
  lanes: MapFlow[]
  figures?: NetworkFigure[]
  unit?: string

  /** Added to the root element's classes. */
  className?: string
}

export function LogisticsNetwork(props: LogisticsNetworkProps) {
  const [controller] = useState(() => createLogisticsNetwork({ heading: props.heading, subheading: props.subheading, geo: props.geo, hubs: props.hubs, lanes: props.lanes, figures: props.figures, unit: props.unit }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setHubs(props.hubs), [controller, props.hubs])
  useEffect(() => controller.setLanes(props.lanes), [controller, props.lanes])
  useEffect(() => controller.setFigures(props.figures), [controller, props.figures])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'logistics-network', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="logistics-network" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="logistics-network-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head"><h3>Lanes this week</h3></header>
          <FlowMap projection="mercator" geo={state.geo} points={state.hubs} flows={state.lanes} label={state.unit} />
        </article>
        <aside data-slot="logistics-network-side" aria-label="Network figures">
          <dl data-slot="block-figures" data-cards="">
            {state.figures.map((f) => (
              <div key={f.id}>
                <dt>{f.label}</dt>
                <dd>
                  {f.value}
                  {f.note ? (
                    <small>{f.note}</small>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
          <article data-slot="block-panel" data-panel="lanes">
            <header data-slot="block-panel-head"><h3>Busiest lanes</h3></header>
            <BarList data={state.busiest} valueLabel={state.unit} limit={6} />
          </article>
        </aside>
      </div>
    </section>
  )
}

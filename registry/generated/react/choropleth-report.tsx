'use client'
// Generated from registry/choropleth-report/choropleth-report.spec.mjs: edit the spec, then run `pnpm generate`.
// A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createChoroplethReport, type GeoInput, type MapMetric } from '@uispace/maps/blocks/choropleth-report'
import { PillTabs } from './pill-tabs'
import { ChoroplethMap } from './choropleth-map'
import { BarList } from './bar-list'

export interface ChoroplethReportProps {
  heading?: string
  subheading?: string
  geo: GeoInput
  metrics: MapMetric[]
  metric?: string
  top?: number
  onMetricChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ChoroplethReport(props: ChoroplethReportProps) {
  const [controller] = useState(() => createChoroplethReport({ heading: props.heading, subheading: props.subheading, geo: props.geo, metrics: props.metrics, metric: props.metric, top: props.top }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onMetricChange: props.onMetricChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGeo(props.geo), [controller, props.geo])
  useEffect(() => controller.setMetrics(props.metrics), [controller, props.metrics])
  useEffect(() => controller.setMetric(props.metric), [controller, props.metric])
  useEffect(() => controller.setTop(props.top), [controller, props.top])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'choropleth-report', controller: controller, agent: {'actions':{'metric':'Switch the metric on the map: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="choropleth-report" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="choropleth-report-bar">
        <PillTabs items={state.tabs} value={state.metricId} onChange={($event) => controller.metric($event.item.id)} />
        <small>{state.best}</small>
      </div>
      <div data-slot="choropleth-report-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head">
            <h3>By country</h3>
            <small data-slot="block-note">{state.countries}</small>
          </header>
          <ChoroplethMap geo={state.geo} data={state.data} label={state.label} format={state.format} tint={state.tint} />
        </article>
        <article data-slot="block-panel" data-panel="rank">
          <header data-slot="block-panel-head"><h3>Leaders</h3></header>
          <p data-slot="block-note">{state.rankTitle}</p>
          <BarList data={state.top} limit={state.topCount} valueLabel={state.label} format={state.format} />
        </article>
      </div>
    </section>
  )
}

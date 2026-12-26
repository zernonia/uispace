// Generated from registry/choropleth-report/choropleth-report.spec.mjs: edit the spec, then run `pnpm generate`.
// A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function ChoroplethReport(props: ChoroplethReportProps) {
  const controller = createChoroplethReport({
    heading: props.heading,
    subheading: props.subheading,
    geo: props.geo,
    metrics: props.metrics,
    metric: props.metric,
    top: props.top,
    onMetricChange: (event) => props.onMetricChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.geo, (value) => controller.setGeo(value))
  createEffect(() => props.metrics, (value) => controller.setMetrics(value))
  createEffect(() => props.metric, (value) => controller.setMetric(value))
  createEffect(() => props.top, (value) => controller.setTop(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'choropleth-report', controller: controller, agent: {'actions':{'metric':'Switch the metric on the map: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="choropleth-report" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="choropleth-report-bar">
        <PillTabs items={state().tabs} value={state().metricId} onChange={($event) => controller.metric($event.item.id)} />
        <small>{state().best}</small>
      </div>
      <div data-slot="choropleth-report-grid">
        <article data-slot="block-panel" data-panel="map">
          <header data-slot="block-panel-head">
            <h3>By country</h3>
            <small data-slot="block-note">{state().countries}</small>
          </header>
          <ChoroplethMap geo={state().geo} data={state().data} label={state().label} format={state().format} tint={state().tint} />
        </article>
        <article data-slot="block-panel" data-panel="rank">
          <header data-slot="block-panel-head"><h3>Leaders</h3></header>
          <p data-slot="block-note">{state().rankTitle}</p>
          <BarList data={state().top} limit={state().topCount} valueLabel={state().label} format={state().format} />
        </article>
      </div>
    </section>
  )
}

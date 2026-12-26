'use client'
// Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
// A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDashboardTraffic, type TrafficList, type ChartSeries, type ChartRow } from '@uispace/core/blocks/dashboard-traffic'
import { ColumnChart } from './column-chart'
import { BarList } from './bar-list'

export interface DashboardTrafficProps {
  heading: string
  subtitle?: string
  series: ChartSeries[]
  days: ChartRow[]
  lists: TrafficList[]

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardTraffic(props: DashboardTrafficProps) {
  const [controller] = useState(() => createDashboardTraffic({ heading: props.heading, subtitle: props.subtitle, series: props.series, days: props.days, lists: props.lists }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setLists(props.lists), [controller, props.lists])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-traffic', controller: controller, agent: {'actions':{'select':'Switch the ranked list: pass the tab id (pages, sources or countries).'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-traffic" data-block="" data-us="" ref={root} className={props.className}>
      <div data-slot="dashboard-traffic-layout">
        <div data-slot="dashboard-card">
          <header data-slot="dashboard-card-head">
            <div>
              <h2 data-slot="dashboard-heading">{state.heading}</h2>
              <p data-slot="dashboard-total">
                <b>{state.visitors}</b>
                <span data-slot="dashboard-note">{state.subtitle}</span>
              </p>
            </div>
          </header>
          <ColumnChart series={state.series} data={state.days} stacked={true} format={{ notation: 'compact' }} />
        </div>
        <div data-slot="dashboard-card">
          <div data-slot="dashboard-tabs" role="tablist" aria-label="Top lists">
            {state.tabs.map((t) => (
              <button key={t.id} type="button" role="tab" data-slot="dashboard-tab" data-id={t.id} aria-selected={t.active ? 'true' : 'false'} tabIndex={t.active ? 0 : -1} onClick={() => controller.select(t.id)}>{t.label}</button>
            ))}
          </div>
          <div data-slot="dashboard-tab-panel" role="tabpanel" aria-label={state.listLabel}>
            <BarList data={state.items} limit={6} valueLabel={'visitors'} />
          </div>
        </div>
      </div>
    </section>
  )
}

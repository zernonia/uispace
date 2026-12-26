'use client'
// Generated from registry/dashboard-overview/dashboard-overview.spec.mjs: edit the spec, then run `pnpm generate`.
// A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDashboardOverview, type OverviewRange } from '@uispace/core/blocks/dashboard-overview'
import { PillTabs } from './pill-tabs'
import { StatCard } from './stat-card'
import { AreaChart } from './area-chart'
import { BarList } from './bar-list'

export interface DashboardOverviewProps {
  heading?: string
  subheading?: string
  ranges: OverviewRange[]
  range?: string
  onRangeChange?: (event: { range: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardOverview(props: DashboardOverviewProps) {
  const [controller] = useState(() => createDashboardOverview({ heading: props.heading, subheading: props.subheading, ranges: props.ranges, range: props.range }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRangeChange: props.onRangeChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setRanges(props.ranges), [controller, props.ranges])
  useEffect(() => controller.setRange(props.range), [controller, props.range])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-overview', controller: controller, agent: {'actions':{'range':'Switch the time range: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-overview" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dashboard-overview-bar">
        <p>Overview</p>
        <PillTabs items={state.tabs} value={state.rangeId} onChange={($event) => controller.range($event.item.id)} />
      </div>
      <ul data-slot="dashboard-overview-stats">
        {state.stats.map((s) => (
          <li key={s.id}>
            <StatCard label={s.label} value={s.value} previous={s.previous} format={s.format} points={s.points} better={s.better} period={s.period} />
          </li>
        ))}
      </ul>
      <div data-slot="dashboard-overview-grid">
        <article data-slot="block-panel" data-panel="traffic">
          <header data-slot="block-panel-head"><h3>Traffic by source</h3></header>
          <AreaChart series={state.series} data={state.rows} />
        </article>
        <article data-slot="block-panel" data-panel="pages">
          <header data-slot="block-panel-head"><h3>Top pages</h3></header>
          <BarList valueLabel="Views" data={state.pages} />
        </article>
      </div>
    </section>
  )
}

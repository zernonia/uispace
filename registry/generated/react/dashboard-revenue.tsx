'use client'
// Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
// A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDashboardRevenue, type RevenueRange, type ChartSeries } from '@uispace/core/blocks/dashboard-revenue'
import { AreaChart } from './area-chart'
import { PieChart } from './pie-chart'

export interface DashboardRevenueProps {
  heading: string
  series: ChartSeries[]
  ranges: RevenueRange[]
  range?: string
  currency?: string
  onRangeChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardRevenue(props: DashboardRevenueProps) {
  const [controller] = useState(() => createDashboardRevenue({ heading: props.heading, series: props.series, ranges: props.ranges, range: props.range, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRangeChange: props.onRangeChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSeries(props.series), [controller, props.series])
  useEffect(() => controller.setRanges(props.ranges), [controller, props.ranges])
  useEffect(() => controller.setRange(props.range), [controller, props.range])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-revenue', controller: controller, agent: {'actions':{'select':'Switch the time range: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-revenue" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="dashboard-revenue-layout">
        <div data-slot="dashboard-card" data-wide="">
          <header data-slot="dashboard-card-head">
            <div>
              <h2 data-slot="dashboard-heading">{state.heading}</h2>
              <p data-slot="dashboard-total">
                <span data-slot="sr-only">{state.final}</span>
                <b aria-hidden="true">{state.total}</b>
                <span data-slot="dashboard-delta" data-up={state.up ? '' : undefined}>
                  <span aria-hidden="true">{state.delta}</span>
                  <span data-slot="sr-only">{state.deltaLabel}</span>
                </span>
              </p>
            </div>
            <div data-slot="dashboard-ranges" role="group" aria-label="Range">
              {state.tabs.map((t) => (
                <button key={t.id} type="button" data-slot="dashboard-range" aria-pressed={t.active ? 'true' : 'false'} onClick={() => controller.select(t.id)}>{t.label}</button>
              ))}
            </div>
          </header>
          <AreaChart series={state.series} data={state.rows} stacked={true} format={{ notation: 'compact' }} />
        </div>
        <div data-slot="dashboard-card">
          <header data-slot="dashboard-card-head">
            <div>
              <h3 data-slot="dashboard-subheading">Breakdown</h3>
              <p data-slot="dashboard-note">{state.period}</p>
            </div>
          </header>
          <PieChart data={state.breakdown} format={{ style: 'currency', currency: 'USD', notation: 'compact' }} />
        </div>
      </div>
    </section>
  )
}

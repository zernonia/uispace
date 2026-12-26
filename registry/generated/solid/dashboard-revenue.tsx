// Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
// A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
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
  class?: string
}

export function DashboardRevenue(props: DashboardRevenueProps) {
  const controller = createDashboardRevenue({
    heading: props.heading,
    series: props.series,
    ranges: props.ranges,
    range: props.range,
    currency: props.currency,
    onRangeChange: (event) => props.onRangeChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.ranges, (value) => controller.setRanges(value))
  createEffect(() => props.range, (value) => controller.setRange(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-revenue', controller: controller, agent: {'actions':{'select':'Switch the time range: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-revenue" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="dashboard-revenue-layout">
        <div data-slot="dashboard-card" data-wide="">
          <header data-slot="dashboard-card-head">
            <div>
              <h2 data-slot="dashboard-heading">{state().heading}</h2>
              <p data-slot="dashboard-total">
                <span data-slot="sr-only">{state().final}</span>
                <b aria-hidden="true">{state().total}</b>
                <span data-slot="dashboard-delta" data-up={state().up ? '' : undefined}>
                  <span aria-hidden="true">{state().delta}</span>
                  <span data-slot="sr-only">{state().deltaLabel}</span>
                </span>
              </p>
            </div>
            <div data-slot="dashboard-ranges" role="group" aria-label="Range">
              <For each={state().tabs} keyed={(t: any) => t.id}>
                {(t$: () => any) => (
                  <button type="button" data-slot="dashboard-range" aria-pressed={t$().active ? 'true' : 'false'} onClick={() => controller.select(t$().id)}>{t$().label}</button>
                )}
              </For>
            </div>
          </header>
          <AreaChart series={state().series} data={state().rows} stacked={true} format={{ notation: 'compact' }} />
        </div>
        <div data-slot="dashboard-card">
          <header data-slot="dashboard-card-head">
            <div>
              <h3 data-slot="dashboard-subheading">Breakdown</h3>
              <p data-slot="dashboard-note">{state().period}</p>
            </div>
          </header>
          <PieChart data={state().breakdown} format={{ style: 'currency', currency: 'USD', notation: 'compact' }} />
        </div>
      </div>
    </section>
  )
}

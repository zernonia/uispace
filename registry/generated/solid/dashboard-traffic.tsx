// Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
// A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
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
  class?: string
}

export function DashboardTraffic(props: DashboardTrafficProps) {
  const controller = createDashboardTraffic({
    heading: props.heading,
    subtitle: props.subtitle,
    series: props.series,
    days: props.days,
    lists: props.lists,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.series, (value) => controller.setSeries(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.lists, (value) => controller.setLists(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-traffic', controller: controller, agent: {'actions':{'select':'Switch the ranked list: pass the tab id (pages, sources or countries).'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-traffic" data-block="" data-us="" ref={root} class={props.class}>
      <div data-slot="dashboard-traffic-layout">
        <div data-slot="dashboard-card">
          <header data-slot="dashboard-card-head">
            <div>
              <h2 data-slot="dashboard-heading">{state().heading}</h2>
              <p data-slot="dashboard-total">
                <b>{state().visitors}</b>
                <span data-slot="dashboard-note">{state().subtitle}</span>
              </p>
            </div>
          </header>
          <ColumnChart series={state().series} data={state().days} stacked={true} format={{ notation: 'compact' }} />
        </div>
        <div data-slot="dashboard-card">
          <div data-slot="dashboard-tabs" role="tablist" aria-label="Top lists">
            <For each={state().tabs} keyed={(t: any) => t.id}>
              {(t$: () => any) => (
                <button type="button" role="tab" data-slot="dashboard-tab" data-id={t$().id} aria-selected={t$().active ? 'true' : 'false'} tabindex={t$().active ? 0 : -1} onClick={() => controller.select(t$().id)}>{t$().label}</button>
              )}
            </For>
          </div>
          <div data-slot="dashboard-tab-panel" role="tabpanel" aria-label={state().listLabel}>
            <BarList data={state().items} limit={6} valueLabel={'visitors'} />
          </div>
        </div>
      </div>
    </section>
  )
}

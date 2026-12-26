// Generated from registry/dashboard-overview/dashboard-overview.spec.mjs: edit the spec, then run `pnpm generate`.
// A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DashboardOverview(props: DashboardOverviewProps) {
  const controller = createDashboardOverview({
    heading: props.heading,
    subheading: props.subheading,
    ranges: props.ranges,
    range: props.range,
    onRangeChange: (event) => props.onRangeChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.ranges, (value) => controller.setRanges(value))
  createEffect(() => props.range, (value) => controller.setRange(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-overview', controller: controller, agent: {'actions':{'range':'Switch the time range: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-overview" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dashboard-overview-bar">
        <p>Overview</p>
        <PillTabs items={state().tabs} value={state().rangeId} onChange={($event) => controller.range($event.item.id)} />
      </div>
      <ul data-slot="dashboard-overview-stats">
        <For each={state().stats} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <li>
              <StatCard label={s$().label} value={s$().value} previous={s$().previous} format={s$().format} points={s$().points} better={s$().better} period={s$().period} />
            </li>
          )}
        </For>
      </ul>
      <div data-slot="dashboard-overview-grid">
        <article data-slot="block-panel" data-panel="traffic">
          <header data-slot="block-panel-head"><h3>Traffic by source</h3></header>
          <AreaChart series={state().series} data={state().rows} />
        </article>
        <article data-slot="block-panel" data-panel="pages">
          <header data-slot="block-panel-head"><h3>Top pages</h3></header>
          <BarList valueLabel="Views" data={state().pages} />
        </article>
      </div>
    </section>
  )
}

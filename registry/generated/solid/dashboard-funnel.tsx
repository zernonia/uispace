// Generated from registry/dashboard-funnel/dashboard-funnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDashboardFunnel, type ChartDatum, type DonutDatum } from '@uispace/core/blocks/dashboard-funnel'
import { FunnelChart } from './funnel-chart'
import { DonutChart } from './donut-chart'

export interface DashboardFunnelProps {
  heading?: string
  subheading?: string
  steps: ChartDatum[]
  sources: DonutDatum[]
  sourcesLabel?: string

  /** Added to the root element's classes. */
  class?: string
}

export function DashboardFunnel(props: DashboardFunnelProps) {
  const controller = createDashboardFunnel({
    heading: props.heading,
    subheading: props.subheading,
    steps: props.steps,
    sources: props.sources,
    sourcesLabel: props.sourcesLabel,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.steps, (value) => controller.setSteps(value))
  createEffect(() => props.sources, (value) => controller.setSources(value))
  createEffect(() => props.sourcesLabel, (value) => controller.setSourcesLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-funnel', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-funnel" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <dl data-slot="block-figures" data-cards="">
        <For each={state().figures} keyed={(f: any) => f.id}>
          {(f$: () => any) => (
            <div>
              <dt>{f$().label}</dt>
              <dd>{f$().value}<small>{f$().note}</small></dd>
            </div>
          )}
        </For>
      </dl>
      <div data-slot="dashboard-funnel-grid">
        <article data-slot="block-panel" data-panel="funnel">
          <header data-slot="block-panel-head"><h3>Funnel</h3></header>
          <FunnelChart data={state().steps} />
        </article>
        <article data-slot="block-panel" data-panel="sources">
          <header data-slot="block-panel-head"><h3>Where they came from</h3></header>
          <DonutChart data={state().sources} label={state().sourcesLabel} />
        </article>
      </div>
    </section>
  )
}

// Generated from registry/deals-pipeline/deals-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDealsPipeline, type Deal } from '@uispace/core/blocks/deals-pipeline'
import { NativeSelect } from './native-select'
import { ScatterChart } from './scatter-chart'
import { DataTable } from './data-table'

export interface DealsPipelineProps {
  heading?: string
  subheading?: string
  deals: Deal[]
  currency?: string
  onFilter?: (event: { owner: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DealsPipeline(props: DealsPipelineProps) {
  const controller = createDealsPipeline({
    heading: props.heading,
    subheading: props.subheading,
    deals: props.deals,
    currency: props.currency,
    onFilter: (event) => props.onFilter?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.deals, (value) => controller.setDeals(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'deals-pipeline', controller: controller, agent: {'actions':{'filter':'Show one owner’s deals: pass the owner as on the filter.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="deals-pipeline" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="deals-pipeline-bar">
        <dl data-slot="block-figures">
          <For each={state().figures} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <div><dt>{f$().label}</dt><dd>{f$().value}</dd></div>
            )}
          </For>
        </dl>
        <NativeSelect options={state().options} value={state().owner} onValueChange={($event) => controller.filter($event.value)} />
      </div>
      <div data-slot="deals-pipeline-grid">
        <article data-slot="block-panel" data-panel="scatter">
          <header data-slot="block-panel-head"><h3>Value by days open</h3></header>
          <ScatterChart xLabel="Days open" yLabel="Value" series={state().series} points={state().points} />
        </article>
        <article data-slot="block-panel" data-panel="top">
          <header data-slot="block-panel-head"><h3>Biggest deals</h3></header>
          <DataTable columns={state().columns} rows={state().rows} />
        </article>
      </div>
    </section>
  )
}

'use client'
// Generated from registry/deals-pipeline/deals-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function DealsPipeline(props: DealsPipelineProps) {
  const [controller] = useState(() => createDealsPipeline({ heading: props.heading, subheading: props.subheading, deals: props.deals, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onFilter: props.onFilter })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setDeals(props.deals), [controller, props.deals])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'deals-pipeline', controller: controller, agent: {'actions':{'filter':'Show one owner’s deals: pass the owner as on the filter.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="deals-pipeline" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="deals-pipeline-bar">
        <dl data-slot="block-figures">
          {state.figures.map((f) => (
            <div key={f.id}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
        <NativeSelect options={state.options} value={state.owner} onValueChange={($event) => controller.filter($event.value)} />
      </div>
      <div data-slot="deals-pipeline-grid">
        <article data-slot="block-panel" data-panel="scatter">
          <header data-slot="block-panel-head"><h3>Value by days open</h3></header>
          <ScatterChart xLabel="Days open" yLabel="Value" series={state.series} points={state.points} />
        </article>
        <article data-slot="block-panel" data-panel="top">
          <header data-slot="block-panel-head"><h3>Biggest deals</h3></header>
          <DataTable columns={state.columns} rows={state.rows} />
        </article>
      </div>
    </section>
  )
}

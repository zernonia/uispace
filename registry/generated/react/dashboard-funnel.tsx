'use client'
// Generated from registry/dashboard-funnel/dashboard-funnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function DashboardFunnel(props: DashboardFunnelProps) {
  const [controller] = useState(() => createDashboardFunnel({ heading: props.heading, subheading: props.subheading, steps: props.steps, sources: props.sources, sourcesLabel: props.sourcesLabel }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setSteps(props.steps), [controller, props.steps])
  useEffect(() => controller.setSources(props.sources), [controller, props.sources])
  useEffect(() => controller.setSourcesLabel(props.sourcesLabel), [controller, props.sourcesLabel])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-funnel', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-funnel" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <dl data-slot="block-figures" data-cards="">
        {state.figures.map((f) => (
          <div key={f.id}><dt>{f.label}</dt><dd>{f.value}<small>{f.note}</small></dd></div>
        ))}
      </dl>
      <div data-slot="dashboard-funnel-grid">
        <article data-slot="block-panel" data-panel="funnel">
          <header data-slot="block-panel-head"><h3>Funnel</h3></header>
          <FunnelChart data={state.steps} />
        </article>
        <article data-slot="block-panel" data-panel="sources">
          <header data-slot="block-panel-head"><h3>Where they came from</h3></header>
          <DonutChart data={state.sources} label={state.sourcesLabel} />
        </article>
      </div>
    </section>
  )
}

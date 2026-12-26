'use client'
// Generated from registry/dashboard-contributions/dashboard-contributions.spec.mjs: edit the spec, then run `pnpm generate`.
// A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDashboardContributions, type HeatDatum, type BarListItem } from '@uispace/core/blocks/dashboard-contributions'
import { NumberTicker } from './number-ticker'
import { HeatmapChart } from './heatmap-chart'
import { BarList } from './bar-list'

export interface DashboardContributionsProps {
  heading?: string
  subheading?: string
  days: HeatDatum[]
  languages: BarListItem[]
  unit?: string

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardContributions(props: DashboardContributionsProps) {
  const [controller] = useState(() => createDashboardContributions({ heading: props.heading, subheading: props.subheading, days: props.days, languages: props.languages, unit: props.unit }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setDays(props.days), [controller, props.days])
  useEffect(() => controller.setLanguages(props.languages), [controller, props.languages])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-contributions', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-contributions" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dashboard-contributions-top">
        <p data-slot="dashboard-contributions-total">
          <NumberTicker value={state.total} />
          <span>{state.unit}{' this half-year'}</span>
        </p>
        <dl data-slot="block-figures">
          {state.figures.map((f) => (
            <div key={f.id}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </div>
      <div data-slot="dashboard-contributions-grid">
        <article data-slot="block-panel" data-panel="heatmap">
          <header data-slot="block-panel-head"><h3>Activity</h3></header>
          <HeatmapChart data={state.days} unit={state.unit} />
        </article>
        <article data-slot="block-panel" data-panel="languages">
          <header data-slot="block-panel-head"><h3>Languages</h3></header>
          <BarList valueLabel="Commits" data={state.languages} />
        </article>
      </div>
    </section>
  )
}

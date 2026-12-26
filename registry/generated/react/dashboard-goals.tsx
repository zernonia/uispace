'use client'
// Generated from registry/dashboard-goals/dashboard-goals.spec.mjs: edit the spec, then run `pnpm generate`.
// Goals as rings that fill to how far along each is, and an overall score on a gauge.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDashboardGoals, type GoalItem, type GaugeZone } from '@uispace/core/blocks/dashboard-goals'
import { GaugeChart } from './gauge-chart'
import { ProgressRing } from './progress-ring'

export interface DashboardGoalsProps {
  heading?: string
  subheading?: string
  goals: GoalItem[]
  score: number
  scoreLabel?: string
  zones?: GaugeZone[]

  /** Added to the root element's classes. */
  className?: string
}

export function DashboardGoals(props: DashboardGoalsProps) {
  const [controller] = useState(() => createDashboardGoals({ heading: props.heading, subheading: props.subheading, goals: props.goals, score: props.score, scoreLabel: props.scoreLabel, zones: props.zones }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setGoals(props.goals), [controller, props.goals])
  useEffect(() => controller.setScore(props.score), [controller, props.score])
  useEffect(() => controller.setScoreLabel(props.scoreLabel), [controller, props.scoreLabel])
  useEffect(() => controller.setZones(props.zones), [controller, props.zones])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-goals', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-goals" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dashboard-goals-grid">
        <article data-slot="block-panel" data-panel="score">
          <header data-slot="block-panel-head"><h3>{state.scoreLabel}</h3></header>
          <GaugeChart value={state.score} zones={state.zones} label={state.scoreLabel} />
        </article>
        <article data-slot="block-panel" data-panel="goals">
          <header data-slot="block-panel-head">
            <h3>Quarter goals</h3>
            <span data-slot="block-note">{state.met}</span>
          </header>
          <ul data-slot="dashboard-goals-list">
            {state.goals.map((g) => (
              <li key={g.id} data-met={g.met ? '' : undefined}>
                <ProgressRing value={g.percent} />
                <div><b>{g.label}</b><small>{g.text}</small></div>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

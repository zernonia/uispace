// Generated from registry/dashboard-goals/dashboard-goals.spec.mjs: edit the spec, then run `pnpm generate`.
// Goals as rings that fill to how far along each is, and an overall score on a gauge.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DashboardGoals(props: DashboardGoalsProps) {
  const controller = createDashboardGoals({
    heading: props.heading,
    subheading: props.subheading,
    goals: props.goals,
    score: props.score,
    scoreLabel: props.scoreLabel,
    zones: props.zones,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.goals, (value) => controller.setGoals(value))
  createEffect(() => props.score, (value) => controller.setScore(value))
  createEffect(() => props.scoreLabel, (value) => controller.setScoreLabel(value))
  createEffect(() => props.zones, (value) => controller.setZones(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-goals', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-goals" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dashboard-goals-grid">
        <article data-slot="block-panel" data-panel="score">
          <header data-slot="block-panel-head"><h3>{state().scoreLabel}</h3></header>
          <GaugeChart value={state().score} zones={state().zones} label={state().scoreLabel} />
        </article>
        <article data-slot="block-panel" data-panel="goals">
          <header data-slot="block-panel-head">
            <h3>Quarter goals</h3>
            <span data-slot="block-note">{state().met}</span>
          </header>
          <ul data-slot="dashboard-goals-list">
            <For each={state().goals} keyed={(g: any) => g.id}>
              {(g$: () => any) => (
                <li data-met={g$().met ? '' : undefined}>
                  <ProgressRing value={g$().percent} />
                  <div><b>{g$().label}</b><small>{g$().text}</small></div>
                </li>
              )}
            </For>
          </ul>
        </article>
      </div>
    </section>
  )
}

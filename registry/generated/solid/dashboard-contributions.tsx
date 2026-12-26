// Generated from registry/dashboard-contributions/dashboard-contributions.spec.mjs: edit the spec, then run `pnpm generate`.
// A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DashboardContributions(props: DashboardContributionsProps) {
  const controller = createDashboardContributions({
    heading: props.heading,
    subheading: props.subheading,
    days: props.days,
    languages: props.languages,
    unit: props.unit,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.languages, (value) => controller.setLanguages(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-contributions', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-contributions" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dashboard-contributions-top">
        <p data-slot="dashboard-contributions-total">
          <NumberTicker value={state().total} />
          <span>{state().unit}{' this half-year'}</span>
        </p>
        <dl data-slot="block-figures">
          <For each={state().figures} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <div><dt>{f$().label}</dt><dd>{f$().value}</dd></div>
            )}
          </For>
        </dl>
      </div>
      <div data-slot="dashboard-contributions-grid">
        <article data-slot="block-panel" data-panel="heatmap">
          <header data-slot="block-panel-head"><h3>Activity</h3></header>
          <HeatmapChart data={state().days} unit={state().unit} />
        </article>
        <article data-slot="block-panel" data-panel="languages">
          <header data-slot="block-panel-head"><h3>Languages</h3></header>
          <BarList valueLabel="Commits" data={state().languages} />
        </article>
      </div>
    </section>
  )
}

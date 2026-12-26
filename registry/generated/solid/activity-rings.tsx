// Generated from registry/activity-rings/activity-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createActivityRings, type RingDay } from '@uispace/core/blocks/activity-rings'
import { PillTabs } from './pill-tabs'
import { RadialBarChart } from './radial-bar-chart'
import { Sparkline } from './sparkline'

export interface ActivityRingsProps {
  heading?: string
  subheading?: string
  days: RingDay[]
  day?: string
  onDayChange?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ActivityRings(props: ActivityRingsProps) {
  const controller = createActivityRings({
    heading: props.heading,
    subheading: props.subheading,
    days: props.days,
    day: props.day,
    onDayChange: (event) => props.onDayChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.days, (value) => controller.setDays(value))
  createEffect(() => props.day, (value) => controller.setDay(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'activity-rings', controller: controller, agent: {'actions':{'pick':'Look at one day: pass its id from state.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="activity-rings" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <PillTabs items={state().tabs} value={state().dayId} onChange={($event) => controller.pick($event.item.id)} />
      <div data-slot="activity-rings-grid">
        <article data-slot="block-panel" data-panel="rings">
          <header data-slot="block-panel-head"><h3>Today</h3></header>
          <RadialBarChart data={state().rings} label={state().closed} />
        </article>
        <ul data-slot="activity-rings-trends">
          <For each={state().trends} keyed={(t: any) => t.id}>
            {(t$: () => any) => (
              <li>
                <div><b>{t$().label}</b><small>{t$().text}</small></div>
                <Sparkline data={t$().data} label={t$().label} />
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  )
}

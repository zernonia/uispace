// Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
// Big numbers that count up from zero when the section scrolls into view, each with a label.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createStatsCounters, type Stat } from '@uispace/core/blocks/stats-counters'

export interface StatsCountersProps {
  heading?: string
  subtitle?: string
  items: Stat[]

  /** Added to the root element's classes. */
  class?: string
}

export function StatsCounters(props: StatsCountersProps) {
  const controller = createStatsCounters({
    heading: props.heading,
    subtitle: props.subtitle,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stats-counters', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="stats-counters" data-block="" data-us="" ref={root} class={props.class}>
      <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subtitle}</p></header>
      <dl data-slot="stats-counters-list">
        <For each={state().items} keyed={(s: any) => s.id}>
          {(s$: () => any) => (
            <div data-slot="stats-counters-item">
              <dt>{s$().label}</dt>
              <dd>
                <span data-slot="sr-only">{s$().final}</span>
                <span aria-hidden="true">{s$().text}</span>
              </dd>
            </div>
          )}
        </For>
      </dl>
    </section>
  )
}

// Generated from registry/stats-cards/stats-cards.spec.mjs: edit the spec, then run `pnpm generate`.
// Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createStatsCards, type StatCard } from '@uispace/core/blocks/stats-cards'

export interface StatsCardsProps {
  heading?: string
  items: StatCard[]

  /** Added to the root element's classes. */
  class?: string
}

export function StatsCards(props: StatsCardsProps) {
  const controller = createStatsCards({
    heading: props.heading,
    items: props.items,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stats-cards', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="stats-cards" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2></header>
      </Show>
      <ul data-slot="stats-cards-list">
        <For each={state().items} keyed={(c: any) => c.id}>
          {(c$: () => any) => (
            <li data-slot="stats-cards-card" style={{ '--i': c$().index }}>
              <p data-slot="stats-cards-label">{c$().label}</p>
              <p data-slot="stats-cards-value">
                <span data-slot="sr-only">{c$().final}</span>
                <span aria-hidden="true">{c$().text}</span>
              </p>
              <p data-slot="stats-cards-delta" data-up={c$().up ? '' : undefined}>
                <span aria-hidden="true">{c$().delta}</span>
                <span data-slot="sr-only">{c$().deltaLabel}</span>
              </p>
              <svg data-slot="stats-cards-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
                <path data-slot="stats-cards-area" d={c$().area}></path>
                <path data-slot="stats-cards-line" d={c$().path}></path>
              </svg>
            </li>
          )}
        </For>
      </ul>
    </section>
  )
}

// Generated from registry/bar-list/bar-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Ranked rows (pages, sources, countries) with a bar behind each label: bars grow in one after another and ease to new widths, with a button for the rest.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createBarList, type BarListItem } from '@uispace/core/bar-list'

export interface BarListProps {
  data: BarListItem[]
  limit?: number
  valueLabel?: string
  format?: Intl.NumberFormatOptions

  /** Added to the root element's classes. */
  class?: string
}

export function BarList(props: BarListProps) {
  const controller = createBarList({
    data: props.data,
    limit: props.limit,
    valueLabel: props.valueLabel,
    format: props.format,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.limit, (value) => controller.setLimit(value))
  createEffect(() => props.valueLabel, (value) => controller.setValueLabel(value))
  createEffect(() => props.format, (value) => controller.setFormat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-list', controller: controller, agent: {'actions':{'showAll':'Show the rows that are folded away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="bar-list" data-us="" ref={root} class={props.class}>
      <ol data-slot="bar-list-rows" aria-label={'Ranked by ' + state().valueLabel}>
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <li data-slot="bar-list-row" style={{ '--w': r$().width, '--i': r$().index }}>
              <span data-slot="bar-list-bar" aria-hidden="true"></span>
              <span data-slot="bar-list-label">
                {r$().label}
                <Show when={r$().detail}>
                  <small>{r$().detail}</small>
                </Show>
              </span>
              <span data-slot="bar-list-value">{r$().value}<small>{r$().share}</small></span>
            </li>
          )}
        </For>
      </ol>
      <Show when={state().more}>
        <button type="button" data-slot="bar-list-more" onClick={() => controller.showAll()}>{state().rest}</button>
      </Show>
    </figure>
  )
}

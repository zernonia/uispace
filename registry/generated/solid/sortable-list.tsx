// Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.
import { createEffect, createSignal, flush, For, onSettled, Show } from 'solid-js'
import { createSortableList, type SortableItem } from '@uispace/core/sortable-list'

export interface SortableListProps {
  items: SortableItem[]
  onReorder?: (event: { items: SortableItem[]; item: SortableItem; from: number; to: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function SortableList(props: SortableListProps) {
  const controller = createSortableList({
    items: props.items,
    onReorder: (event) => props.onReorder?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['ul']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sortable-list', controller: controller })
    controller.mount(root, () => flush())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <ul data-slot="sortable-list" data-us="" ref={root} class={props.class}>
      <For each={state().items} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <li data-slot="sortable-item" data-id={item$().id}>
            <button type="button" data-slot="sortable-handle" aria-label={'Move ' + item$().label + ' (Alt+Arrow keys)'}></button>
            <Show when={item$().image}>
              <img data-slot="sortable-image" alt="" draggable="false" decoding="async" src={item$().image ?? ''} />
            </Show>
            <span data-slot="sortable-label">{item$().label}</span>
            <Show when={item$().meta}>
              <span data-slot="sortable-meta">{item$().meta ?? ''}</span>
            </Show>
          </li>
        )}
      </For>
    </ul>
  )
}

// Generated from registry/pin-list/pin-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPinList, type PinItem } from '@uispace/core/pin-list'

export interface PinListProps {
  items: PinItem[]
  onPinChange?: (event: { item: PinItem; pinned: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PinList(props: PinListProps) {
  const controller = createPinList({
    items: props.items,
    onPinChange: (event) => props.onPinChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pin-list', controller: controller, agent: {'actions':{'toggle':'Pin or unpin an item: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="pin-list" data-us="" ref={root} class={props.class}>
      <Show when={state().pinned.length}>
        <p data-slot="pin-list-heading">Pinned</p>
      </Show>
      <ul data-slot="pin-list-group" data-group="pinned">
        <For each={state().pinned} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <li data-slot="pin-list-item" data-pinned="" data-id={item$().id}>
              <div data-slot="pin-list-text"><b>{item$().title}</b><small>{item$().meta ?? ''}</small></div>
              <button type="button" data-slot="pin-list-pin" aria-pressed="true" aria-label={'Unpin ' + item$().title} onClick={() => controller.toggle(item$().id)}></button>
            </li>
          )}
        </For>
      </ul>
      <p data-slot="pin-list-heading">All</p>
      <ul data-slot="pin-list-group" data-group="rest">
        <For each={state().rest} keyed={(item: any) => item.id}>
          {(item$: () => any) => (
            <li data-slot="pin-list-item" data-id={item$().id}>
              <div data-slot="pin-list-text"><b>{item$().title}</b><small>{item$().meta ?? ''}</small></div>
              <button type="button" data-slot="pin-list-pin" aria-pressed="false" aria-label={'Pin ' + item$().title} onClick={() => controller.toggle(item$().id)}></button>
            </li>
          )}
        </For>
      </ul>
    </div>
  )
}

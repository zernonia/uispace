// Generated from registry/dock/dock.spec.mjs: edit the spec, then run `pnpm generate`.
// A macOS-style dock: icons swell as the pointer passes and push their neighbours aside; a click bounces.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createDock, type DockItem } from '@uispace/core/dock'

export interface DockProps {
  items: DockItem[]
  onSelect?: (event: { item: DockItem }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Dock(props: DockProps) {
  const controller = createDock({
    items: props.items,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['nav']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dock', controller: controller, agent: {'actions':{'select':'Choose a dock item: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <nav data-slot="dock" data-us="" ref={root} class={props.class}>
      <For each={state().items} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <button type="button" data-slot="dock-item" data-id={item$().id} aria-label={item$().label} onClick={() => controller.select(item$().id)} style={{ '--dock-color': item$().color }}>
            <span data-slot="dock-icon" aria-hidden="true">{item$().icon}</span>
            <span data-slot="dock-label" aria-hidden="true">{item$().label}</span>
          </button>
        )}
      </For>
    </nav>
  )
}

// Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A round button that fans its actions out in an arc, one after another.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createRadialMenu, type RadialItem } from '@uispace/core/radial-menu'

export interface RadialMenuProps {
  items: RadialItem[]
  onSelect?: (event: { item: RadialItem }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function RadialMenu(props: RadialMenuProps) {
  const controller = createRadialMenu({
    items: props.items,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'radial-menu', controller: controller, agent: {'actions':{'toggle':'Fan the actions out, or fold them back.','select':'Choose an action: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="radial-menu" data-us="" ref={root} data-open={state().open ? '' : undefined} class={props.class}>
      <For each={state().items} keyed={(item: any) => item.id}>
        {(item$: () => any) => (
          <button type="button" data-slot="radial-menu-item" aria-label={item$().label} title={item$().label} tabindex={state().open ? 0 : -1} onClick={() => controller.select(item$().id)} style={{ '--angle': item$().angle, '--i': item$().i }}>{item$().icon}</button>
        )}
      </For>
      <button type="button" data-slot="radial-menu-trigger" aria-label="Actions" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggle()}></button>
    </div>
  )
}

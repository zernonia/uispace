// Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'

export interface ToggleGroupProps {
  items: ToggleOption[]
  value?: string[]
  multiple?: boolean
  onValueChange?: (event: { value: string[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ToggleGroup(props: ToggleGroupProps) {
  const controller = createToggleGroup({
    items: props.items,
    value: props.value,
    multiple: props.multiple,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.multiple, (value) => controller.setMultiple(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'toggle-group', controller: controller, agent: {'actions':{'toggle':'Switch an option on or off: pass its value.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div role="group" data-slot="toggle-group" data-us="" ref={root} data-multiple={state().multiple ? '' : undefined} class={props.class}>
      <span data-slot="toggle-group-pill" aria-hidden="true"></span>
      <For each={state().items} keyed={(item: any) => item.value}>
        {(item$: () => any) => (
          <button type="button" data-slot="toggle-group-item" data-value={item$().value} aria-pressed={item$().on ? 'true' : 'false'} tabindex={item$().tabindex} disabled={item$().disabled} onClick={() => controller.toggle(item$().value)}>{item$().label}</button>
        )}
      </For>
    </div>
  )
}

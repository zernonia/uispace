// Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createKbd } from '@uispace/core/kbd'

export interface KbdProps {
  keys: string[] | string

  /** Added to the root element's classes. */
  class?: string
}

export function Kbd(props: KbdProps) {
  const controller = createKbd({
    keys: props.keys,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.keys, (value) => controller.setKeys(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'kbd', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="kbd-group" data-us="" ref={root} data-pressed={state().pressed ? '' : undefined} class={props.class}>
      <For each={state().keys} keyed={(key: any) => key.id}>
        {(key$: () => any) => (
          <kbd data-slot="kbd">{key$().label}</kbd>
        )}
      </For>
    </span>
  )
}

// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createButtonGroup } from '@uispace/core/button-group'

export interface ButtonGroupProps {
  orientation?: 'horizontal' | 'vertical'

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ButtonGroup(props: ButtonGroupProps) {
  const controller = createButtonGroup({
    orientation: props.orientation,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.orientation, (value) => controller.setOrientation(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'button-group', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div role="group" data-slot="button-group" data-us="" ref={root} data-orientation={state().orientation ?? 'horizontal'} class={props.class}>{props.children}</div>
  )
}

// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createButtonGroup } from '@uiverse/core/button-group'

export interface ButtonGroupProps {
  orientation?: 'horizontal' | 'vertical'

  children?: JSX.Element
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
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div role="group" data-slot="button-group" ref={root} data-orientation={state().orientation ?? 'horizontal'}>{props.children}</div>
  )
}

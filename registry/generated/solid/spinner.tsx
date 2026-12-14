// Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator, announced to screen readers by its label.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSpinner } from '@uispace/core/spinner'

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

export function Spinner(props: SpinnerProps) {
  const controller = createSpinner({
    size: props.size,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.size, (value) => controller.setSize(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'spinner', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span role="status" data-slot="spinner" ref={root} data-size={state().size ?? 'md'}>
      <span data-slot="spinner-ring" aria-hidden="true"></span>
      <span data-slot="spinner-label">{state().label ?? 'Loading…'}</span>
    </span>
  )
}

// Generated from registry/status/status.spec.mjs: edit the spec, then run `pnpm generate`.
// A live dot and label for operational, degraded, down and maintenance states.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createStatus, type StatusKind } from '@uispace/core/status'

export interface StatusProps {
  status?: StatusKind
  label?: string

  /** Added to the root element's classes. */
  class?: string
}

export function Status(props: StatusProps) {
  const controller = createStatus({
    status: props.status,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.status, (value) => controller.setStatus(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'status', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="status" data-us="" ref={root} data-status={state().status} class={props.class}>
      <span data-slot="status-dot" aria-hidden="true"></span>
      <span data-slot="status-label">{state().text}</span>
    </span>
  )
}

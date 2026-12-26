// Generated from registry/alert/alert.spec.mjs: edit the spec, then run `pnpm generate`.
// A callout with an optional icon, a title and a description, in five tones.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createAlert, type AlertVariant } from '@uispace/core/alert'

export interface AlertProps {
  variant?: AlertVariant

  icon?: JSX.Element
  title?: JSX.Element
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Alert(props: AlertProps) {
  const controller = createAlert({
    variant: props.variant,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.variant, (value) => controller.setVariant(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'alert', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div role="alert" data-slot="alert" data-us="" ref={root} data-variant={state().variant ?? 'default'} class={props.class}>
      <span data-slot="alert-icon" aria-hidden="true">{props.icon}</span>
      <div data-slot="alert-title">{props.title}</div>
      <div data-slot="alert-description">{props.children}</div>
    </div>
  )
}

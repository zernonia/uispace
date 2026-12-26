// Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
// A small label for status, counts and tags.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createBadge, type BadgeVariant } from '@uispace/core/badge'

export interface BadgeProps {
  variant?: BadgeVariant

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Badge(props: BadgeProps) {
  const controller = createBadge({
    variant: props.variant,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.variant, (value) => controller.setVariant(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'badge', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="badge" data-us="" ref={root} data-variant={state().variant ?? 'default'} class={props.class}>{props.children}</span>
  )
}

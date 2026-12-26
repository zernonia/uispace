// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
import { createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createRipple } from '@uispace/core/ripple'

export interface RippleProps {

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Ripple(props: RippleProps) {
  const controller = createRipple({
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ripple', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="ripple" data-us="" ref={root} class={props.class}>
      {props.children}
      <span data-slot="ripple-layer" aria-hidden="true"></span>
    </span>
  )
}

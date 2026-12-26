// Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
// Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createMagnetic } from '@uispace/core/magnetic'

export interface MagneticProps {
  strength?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Magnetic(props: MagneticProps) {
  const controller = createMagnetic({
    strength: props.strength,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['span']

  createEffect(() => props.strength, (value) => controller.setStrength(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'magnetic', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <span data-slot="magnetic" data-us="" ref={root} class={props.class}><span data-slot="magnetic-content">{props.children}</span></span>
  )
}

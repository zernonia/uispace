// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTiltCard } from '@uispace/core/tilt-card'

export interface TiltCardProps {
  max?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function TiltCard(props: TiltCardProps) {
  const controller = createTiltCard({
    max: props.max,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.max, (value) => controller.setMax(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tilt-card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="tilt-card" data-us="" ref={root} class={props.class}>
      <div data-slot="tilt-card-inner">
        {props.children}
        <span data-slot="tilt-card-glare" aria-hidden="true"></span>
      </div>
    </div>
  )
}

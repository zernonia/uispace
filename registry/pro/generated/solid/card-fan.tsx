// Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
// A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCardFan } from '@uispace/pro/card-fan'

export interface CardFanProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function CardFan(props: CardFanProps) {
  const controller = createCardFan({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'card-fan', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="card-fan" data-us="" ref={root} class={props.class}>
      <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
      <div data-slot="card-fan-content">{props.children}</div>
    </div>
  )
}

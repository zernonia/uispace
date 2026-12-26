// Generated from registry/pro/shatter-sphere/shatter-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted sphere that cracks into turning shards on a click and pulls itself back together; shards lift toward the pointer.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createShatterSphere } from '@uispace/pro/shatter-sphere'

export interface ShatterSphereProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ShatterSphere(props: ShatterSphereProps) {
  const controller = createShatterSphere({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shatter-sphere', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="shatter-sphere" data-us="" ref={root} class={props.class}>
      <canvas data-slot="shatter-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="shatter-sphere-content">{props.children}</div>
    </div>
  )
}

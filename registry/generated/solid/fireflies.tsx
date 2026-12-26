// Generated from registry/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createFireflies } from '@uispace/scenes/fireflies'

export interface FirefliesProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Fireflies(props: FirefliesProps) {
  const controller = createFireflies({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'fireflies', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="fireflies" data-us="" ref={root} class={props.class}>
      <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
      <div data-slot="fireflies-content">{props.children}</div>
    </div>
  )
}

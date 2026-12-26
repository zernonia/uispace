// Generated from registry/constellation/constellation.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars drifting in depth, linked by faint lines when close; stars near the pointer light up and a click sends a pulse.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createConstellation } from '@uispace/scenes/constellation'

export interface ConstellationProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Constellation(props: ConstellationProps) {
  const controller = createConstellation({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'constellation', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="constellation" data-us="" ref={root} class={props.class}>
      <canvas data-slot="constellation-canvas" aria-hidden="true"></canvas>
      <div data-slot="constellation-content">{props.children}</div>
    </div>
  )
}

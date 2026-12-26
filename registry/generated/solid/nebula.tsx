// Generated from registry/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
// Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNebula } from '@uispace/scenes/nebula'

export interface NebulaProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Nebula(props: NebulaProps) {
  const controller = createNebula({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'nebula', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="nebula" data-us="" ref={root} class={props.class}>
      <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
      <div data-slot="nebula-content">{props.children}</div>
    </div>
  )
}

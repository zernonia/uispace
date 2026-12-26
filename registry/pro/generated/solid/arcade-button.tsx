// Generated from registry/pro/arcade-button/arcade-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A big glossy arcade button in a metal bezel that lifts toward the pointer, sinks on a click and sends a ring of light across the floor.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createArcadeButton } from '@uispace/pro/arcade-button'

export interface ArcadeButtonProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function ArcadeButton(props: ArcadeButtonProps) {
  const controller = createArcadeButton({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'arcade-button', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="arcade-button" data-us="" ref={root} class={props.class}>
      <canvas data-slot="arcade-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="arcade-button-content">{props.children}</div>
    </div>
  )
}

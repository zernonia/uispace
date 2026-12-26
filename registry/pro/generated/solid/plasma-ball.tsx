// Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createPlasmaBall } from '@uispace/pro/plasma-ball'

export interface PlasmaBallProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function PlasmaBall(props: PlasmaBallProps) {
  const controller = createPlasmaBall({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'plasma-ball', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="plasma-ball" data-us="" ref={root} class={props.class}>
      <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-ball-content">{props.children}</div>
    </div>
  )
}

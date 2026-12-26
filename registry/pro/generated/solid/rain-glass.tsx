// Generated from registry/pro/rain-glass/rain-glass.spec.mjs: edit the spec, then run `pnpm generate`.
// Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createRainGlass } from '@uispace/pro/rain-glass'

export interface RainGlassProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function RainGlass(props: RainGlassProps) {
  const controller = createRainGlass({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'rain-glass', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="rain-glass" data-us="" ref={root} class={props.class}>
      <canvas data-slot="rain-glass-canvas" aria-hidden="true"></canvas>
      <div data-slot="rain-glass-content">{props.children}</div>
    </div>
  )
}

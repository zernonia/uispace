// Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createPendulumWave } from '@uispace/pro/pendulum-wave'

export interface PendulumWaveProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function PendulumWave(props: PendulumWaveProps) {
  const controller = createPendulumWave({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pendulum-wave', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="pendulum-wave" data-us="" ref={root} class={props.class}>
      <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="pendulum-wave-content">{props.children}</div>
    </div>
  )
}

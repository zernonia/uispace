// Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createLowPolyPlanet } from '@uispace/pro/low-poly-planet'

export interface LowPolyPlanetProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function LowPolyPlanet(props: LowPolyPlanetProps) {
  const controller = createLowPolyPlanet({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'low-poly-planet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="low-poly-planet" data-us="" ref={root} class={props.class}>
      <canvas data-slot="low-poly-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="low-poly-planet-content">{props.children}</div>
    </div>
  )
}

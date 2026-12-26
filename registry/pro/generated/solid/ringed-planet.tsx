// Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createRingedPlanet } from '@uispace/pro/ringed-planet'

export interface RingedPlanetProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function RingedPlanet(props: RingedPlanetProps) {
  const controller = createRingedPlanet({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ringed-planet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="ringed-planet" data-us="" ref={root} class={props.class}>
      <canvas data-slot="ringed-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="ringed-planet-content">{props.children}</div>
    </div>
  )
}

// Generated from registry/pro/isometric-city/isometric-city.spec.mjs: edit the spec, then run `pnpm generate`.
// A block of towers whose windows light up at dusk, turning slowly; the pointer turns it and a click sends a wave of lights.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createIsometricCity } from '@uispace/pro/isometric-city'

export interface IsometricCityProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function IsometricCity(props: IsometricCityProps) {
  const controller = createIsometricCity({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'isometric-city', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="isometric-city" data-us="" ref={root} class={props.class}>
      <canvas data-slot="isometric-city-canvas" aria-hidden="true"></canvas>
      <div data-slot="isometric-city-content">{props.children}</div>
    </div>
  )
}

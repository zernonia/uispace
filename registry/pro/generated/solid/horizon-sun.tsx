// Generated from registry/pro/horizon-sun/horizon-sun.spec.mjs: edit the spec, then run `pnpm generate`.
// A low sun over still water at dusk, its reflection broken into ripples; the sun follows the pointer along the horizon and flares when held.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createHorizonSun } from '@uispace/pro/horizon-sun'

export interface HorizonSunProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function HorizonSun(props: HorizonSunProps) {
  const controller = createHorizonSun({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'horizon-sun', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="horizon-sun" data-us="" ref={root} class={props.class}>
      <canvas data-slot="horizon-sun-canvas" aria-hidden="true"></canvas>
      <div data-slot="horizon-sun-content">{props.children}</div>
    </div>
  )
}

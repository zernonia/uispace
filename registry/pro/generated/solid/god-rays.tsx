// Generated from registry/pro/god-rays/god-rays.spec.mjs: edit the spec, then run `pnpm generate`.
// Shafts of light breaking through a drifting canopy with dust in the beams; the pointer moves the light.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createGodRays } from '@uispace/pro/god-rays'

export interface GodRaysProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function GodRays(props: GodRaysProps) {
  const controller = createGodRays({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'god-rays', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="god-rays" data-us="" ref={root} class={props.class}>
      <canvas data-slot="god-rays-canvas" aria-hidden="true"></canvas>
      <div data-slot="god-rays-content">{props.children}</div>
    </div>
  )
}

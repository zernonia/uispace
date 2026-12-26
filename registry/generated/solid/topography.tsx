// Generated from registry/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
// An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTopography } from '@uispace/scenes/topography'

export interface TopographyProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Topography(props: TopographyProps) {
  const controller = createTopography({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'topography', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="topography" data-us="" ref={root} class={props.class}>
      <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
      <div data-slot="topography-content">{props.children}</div>
    </div>
  )
}

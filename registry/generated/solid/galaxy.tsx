// Generated from registry/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
// A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createGalaxy } from '@uispace/scenes/galaxy'

export interface GalaxyProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Galaxy(props: GalaxyProps) {
  const controller = createGalaxy({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'galaxy', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="galaxy" data-us="" ref={root} class={props.class}>
      <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
      <div data-slot="galaxy-content">{props.children}</div>
    </div>
  )
}

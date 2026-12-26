// Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
// Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createOcean } from '@uispace/pro/ocean'

export interface OceanProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Ocean(props: OceanProps) {
  const controller = createOcean({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ocean', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="ocean" data-us="" ref={root} class={props.class}>
      <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
      <div data-slot="ocean-content">{props.children}</div>
    </div>
  )
}

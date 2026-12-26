// Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSnowGlobe } from '@uispace/pro/snow-globe'

export interface SnowGlobeProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SnowGlobe(props: SnowGlobeProps) {
  const controller = createSnowGlobe({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'snow-globe', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="snow-globe" data-us="" ref={root} class={props.class}>
      <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
      <div data-slot="snow-globe-content">{props.children}</div>
    </div>
  )
}

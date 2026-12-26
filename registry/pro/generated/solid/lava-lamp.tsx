// Generated from registry/pro/lava-lamp/lava-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createLavaLamp } from '@uispace/pro/lava-lamp'

export interface LavaLampProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function LavaLamp(props: LavaLampProps) {
  const controller = createLavaLamp({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lava-lamp', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="lava-lamp" data-us="" ref={root} class={props.class}>
      <canvas data-slot="lava-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="lava-lamp-content">{props.children}</div>
    </div>
  )
}

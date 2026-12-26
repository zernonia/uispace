// Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNeonRings } from '@uispace/pro/neon-rings'

export interface NeonRingsProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function NeonRings(props: NeonRingsProps) {
  const controller = createNeonRings({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'neon-rings', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="neon-rings" data-us="" ref={root} class={props.class}>
      <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-rings-content">{props.children}</div>
    </div>
  )
}

// Generated from registry/pro/dither-gradient/dither-gradient.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createDitherGradient } from '@uispace/pro/dither-gradient'

export interface DitherGradientProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function DitherGradient(props: DitherGradientProps) {
  const controller = createDitherGradient({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dither-gradient', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="dither-gradient" data-us="" ref={root} class={props.class}>
      <canvas data-slot="dither-gradient-canvas" aria-hidden="true"></canvas>
      <div data-slot="dither-gradient-content">{props.children}</div>
    </div>
  )
}

// Generated from registry/bubbles/bubbles.spec.mjs: edit the spec, then run `pnpm generate`.
// Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createBubbles } from '@uispace/scenes/bubbles'

export interface BubblesProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Bubbles(props: BubblesProps) {
  const controller = createBubbles({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bubbles', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="bubbles" data-us="" ref={root} class={props.class}>
      <canvas data-slot="bubbles-canvas" aria-hidden="true"></canvas>
      <div data-slot="bubbles-content">{props.children}</div>
    </div>
  )
}

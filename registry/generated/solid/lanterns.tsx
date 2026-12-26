// Generated from registry/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
// Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createLanterns } from '@uispace/scenes/lanterns'

export interface LanternsProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Lanterns(props: LanternsProps) {
  const controller = createLanterns({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lanterns', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="lanterns" data-us="" ref={root} class={props.class}>
      <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
      <div data-slot="lanterns-content">{props.children}</div>
    </div>
  )
}

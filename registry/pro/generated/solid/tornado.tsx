// Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTornado } from '@uispace/pro/tornado'

export interface TornadoProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Tornado(props: TornadoProps) {
  const controller = createTornado({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'tornado', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="tornado" data-us="" ref={root} class={props.class}>
      <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
      <div data-slot="tornado-content">{props.children}</div>
    </div>
  )
}

// Generated from registry/pro/jelly-cube/jelly-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A translucent gummy cube that dents where pressed and jiggles back into shape when let go.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createJellyCube } from '@uispace/pro/jelly-cube'

export interface JellyCubeProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function JellyCube(props: JellyCubeProps) {
  const controller = createJellyCube({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'jelly-cube', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="jelly-cube" data-us="" ref={root} class={props.class}>
      <canvas data-slot="jelly-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="jelly-cube-content">{props.children}</div>
    </div>
  )
}

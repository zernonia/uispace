// Generated from registry/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSandDunes } from '@uispace/scenes/sand-dunes'

export interface SandDunesProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function SandDunes(props: SandDunesProps) {
  const controller = createSandDunes({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sand-dunes', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="sand-dunes" data-us="" ref={root} class={props.class}>
      <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
      <div data-slot="sand-dunes-content">{props.children}</div>
    </div>
  )
}

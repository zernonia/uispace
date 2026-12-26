// Generated from registry/pro/truchet/truchet.spec.mjs: edit the spec, then run `pnpm generate`.
// A woven maze of arcs whose tiles keep turning to rewire the paths; tiles turn as the pointer passes.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createTruchet } from '@uispace/pro/truchet'

export interface TruchetProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Truchet(props: TruchetProps) {
  const controller = createTruchet({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'truchet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="truchet" data-us="" ref={root} class={props.class}>
      <canvas data-slot="truchet-canvas" aria-hidden="true"></canvas>
      <div data-slot="truchet-content">{props.children}</div>
    </div>
  )
}

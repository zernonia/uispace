// Generated from registry/pro/paper-boat/paper-boat.spec.mjs: edit the spec, then run `pnpm generate`.
// A folded paper boat bobbing on a rainy puddle with rings spreading where drops land; rain falls under the pointer and a click rocks the boat.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createPaperBoat } from '@uispace/pro/paper-boat'

export interface PaperBoatProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function PaperBoat(props: PaperBoatProps) {
  const controller = createPaperBoat({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'paper-boat', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="paper-boat" data-us="" ref={root} class={props.class}>
      <canvas data-slot="paper-boat-canvas" aria-hidden="true"></canvas>
      <div data-slot="paper-boat-content">{props.children}</div>
    </div>
  )
}

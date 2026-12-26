// Generated from registry/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars rushing past; the pointer steers, and holding it down engages warp.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createStarfield } from '@uispace/scenes/starfield'

export interface StarfieldProps {
  color?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Starfield(props: StarfieldProps) {
  const controller = createStarfield({
    color: props.color,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'starfield', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="starfield" data-us="" ref={root} class={props.class}>
      <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
      <div data-slot="starfield-content">{props.children}</div>
    </div>
  )
}

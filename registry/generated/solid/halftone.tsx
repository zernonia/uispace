// Generated from registry/halftone/halftone.spec.mjs: edit the spec, then run `pnpm generate`.
// Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createHalftone } from '@uispace/scenes/halftone'

export interface HalftoneProps {
  color?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Halftone(props: HalftoneProps) {
  const controller = createHalftone({
    color: props.color,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.color, (value) => controller.setColor(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'halftone', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="halftone" data-us="" ref={root} class={props.class}>
      <canvas data-slot="halftone-canvas" aria-hidden="true"></canvas>
      <div data-slot="halftone-content">{props.children}</div>
    </div>
  )
}

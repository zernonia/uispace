// Generated from registry/pro/metaballs/metaballs.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of liquid blobs that drift and merge; one follows the pointer and pulls the rest in.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createMetaballs } from '@uispace/pro/metaballs'

export interface MetaballsProps {
  colors?: string[]

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Metaballs(props: MetaballsProps) {
  const controller = createMetaballs({
    colors: props.colors,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'metaballs', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="metaballs" data-us="" ref={root} class={props.class}>
      <canvas data-slot="metaballs-canvas" aria-hidden="true"></canvas>
      <div data-slot="metaballs-content">{props.children}</div>
    </div>
  )
}

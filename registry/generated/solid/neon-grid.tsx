// Generated from registry/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNeonGrid } from '@uispace/scenes/neon-grid'

export interface NeonGridProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function NeonGrid(props: NeonGridProps) {
  const controller = createNeonGrid({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'neon-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="neon-grid" data-us="" ref={root} class={props.class}>
      <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-grid-content">{props.children}</div>
    </div>
  )
}

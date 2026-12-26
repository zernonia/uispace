// Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createHexGrid } from '@uispace/pro/hex-grid'

export interface HexGridProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function HexGrid(props: HexGridProps) {
  const controller = createHexGrid({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hex-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="hex-grid" data-us="" ref={root} class={props.class}>
      <canvas data-slot="hex-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="hex-grid-content">{props.children}</div>
    </div>
  )
}

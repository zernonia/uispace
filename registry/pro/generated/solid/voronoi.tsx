// Generated from registry/pro/voronoi/voronoi.spec.mjs: edit the spec, then run `pnpm generate`.
// Living cells with glowing seams; the cell under the pointer lights up, holding makes them shiver.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createVoronoi } from '@uispace/pro/voronoi'

export interface VoronoiProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function Voronoi(props: VoronoiProps) {
  const controller = createVoronoi({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voronoi', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="voronoi" data-us="" ref={root} class={props.class}>
      <canvas data-slot="voronoi-canvas" aria-hidden="true"></canvas>
      <div data-slot="voronoi-content">{props.children}</div>
    </div>
  )
}

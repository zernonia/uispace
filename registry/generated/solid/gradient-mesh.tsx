// Generated from registry/gradient-mesh/gradient-mesh.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createGradientMesh } from '@uispace/scenes/gradient-mesh'

export interface GradientMeshProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function GradientMesh(props: GradientMeshProps) {
  const controller = createGradientMesh({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gradient-mesh', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="gradient-mesh" data-us="" ref={root} class={props.class}>
      <canvas data-slot="gradient-mesh-canvas" aria-hidden="true"></canvas>
      <div data-slot="gradient-mesh-content">{props.children}</div>
    </div>
  )
}

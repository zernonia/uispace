// Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createVoxelText } from '@uispace/pro/voxel-text'

export interface VoxelTextProps {
  colors?: string[]
  speed?: number
  text?: string

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function VoxelText(props: VoxelTextProps) {
  const controller = createVoxelText({
    colors: props.colors,
    speed: props.speed,
    text: props.text,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voxel-text', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="voxel-text" data-us="" ref={root} class={props.class}>
      <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-text-content">{props.children}</div>
    </div>
  )
}

// Generated from registry/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createVoxelWave } from '@uispace/scenes/voxel-wave'

export interface VoxelWaveProps {
  colors?: string[]
  speed?: number

  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function VoxelWave(props: VoxelWaveProps) {
  const controller = createVoxelWave({
    colors: props.colors,
    speed: props.speed,
  })
  const [, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.colors, (value) => controller.setColors(value))
  createEffect(() => props.speed, (value) => controller.setSpeed(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voxel-wave', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="voxel-wave" data-us="" ref={root} class={props.class}>
      <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-wave-content">{props.children}</div>
    </div>
  )
}

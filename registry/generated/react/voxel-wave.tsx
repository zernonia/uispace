'use client'
// Generated from registry/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createVoxelWave } from '@uispace/scenes/voxel-wave'

export interface VoxelWaveProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function VoxelWave(props: VoxelWaveProps) {
  const [controller] = useState(() => createVoxelWave({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'voxel-wave', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="voxel-wave" data-us="" ref={root} className={props.className}>
      <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-wave-content">{props.children}</div>
    </div>
  )
}

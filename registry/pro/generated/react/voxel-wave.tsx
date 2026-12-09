'use client'
// Generated from registry/pro/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createVoxelWave } from '@uiverse/pro/voxel-wave'

export interface VoxelWaveProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function VoxelWave(props: VoxelWaveProps) {
  const [controller] = useState(() => createVoxelWave({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="voxel-wave" ref={root}>
      <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-wave-content">{props.children}</div>
    </div>
  )
}

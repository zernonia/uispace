'use client'
// Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createVoxelText } from '@uiverse/pro/voxel-text'

export interface VoxelTextProps {
  colors?: string[]
  speed?: number
  text?: string

  children?: ReactNode
}

export function VoxelText(props: VoxelTextProps) {
  const [controller] = useState(() => createVoxelText({ colors: props.colors, speed: props.speed, text: props.text }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="voxel-text" ref={root}>
      <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-text-content">{props.children}</div>
    </div>
  )
}

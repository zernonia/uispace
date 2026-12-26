'use client'
// Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createVoxelText } from '@uispace/pro/voxel-text'

export interface VoxelTextProps {
  colors?: string[]
  speed?: number
  text?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function VoxelText(props: VoxelTextProps) {
  const [controller] = useState(() => createVoxelText({ colors: props.colors, speed: props.speed, text: props.text }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'voxel-text', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="voxel-text" data-us="" ref={root} className={props.className}>
      <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
      <div data-slot="voxel-text-content">{props.children}</div>
    </div>
  )
}

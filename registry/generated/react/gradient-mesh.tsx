'use client'
// Generated from registry/gradient-mesh/gradient-mesh.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createGradientMesh } from '@uispace/scenes/gradient-mesh'

export interface GradientMeshProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function GradientMesh(props: GradientMeshProps) {
  const [controller] = useState(() => createGradientMesh({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'gradient-mesh', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="gradient-mesh" data-us="" ref={root} className={props.className}>
      <canvas data-slot="gradient-mesh-canvas" aria-hidden="true"></canvas>
      <div data-slot="gradient-mesh-content">{props.children}</div>
    </div>
  )
}

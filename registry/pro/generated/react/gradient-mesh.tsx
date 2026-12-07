'use client'
// Generated from registry/pro/gradient-mesh/gradient-mesh.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createGradientMesh } from '@uiverse/pro/gradient-mesh'

export interface GradientMeshProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function GradientMesh(props: GradientMeshProps) {
  const [controller] = useState(() => createGradientMesh({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="gradient-mesh" ref={root}>
      <canvas data-slot="gradient-mesh-canvas" aria-hidden="true"></canvas>
      <div data-slot="gradient-mesh-content">{props.children}</div>
    </div>
  )
}

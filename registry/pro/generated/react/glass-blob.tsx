'use client'
// Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
// A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createGlassBlob } from '@uiverse/pro/glass-blob'

export interface GlassBlobProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function GlassBlob(props: GlassBlobProps) {
  const [controller] = useState(() => createGlassBlob({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="glass-blob" ref={root}>
      <canvas data-slot="glass-blob-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-blob-content">{props.children}</div>
    </div>
  )
}

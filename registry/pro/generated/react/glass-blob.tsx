'use client'
// Generated from registry/pro/glass-blob/glass-blob.spec.mjs: edit the spec, then run `pnpm generate`.
// A liquid glass blob in iridescent colours; it swells toward the pointer and churns while held.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createGlassBlob } from '@uispace/pro/glass-blob'

export interface GlassBlobProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function GlassBlob(props: GlassBlobProps) {
  const [controller] = useState(() => createGlassBlob({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'glass-blob', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="glass-blob" data-us="" ref={root} className={props.className}>
      <canvas data-slot="glass-blob-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-blob-content">{props.children}</div>
    </div>
  )
}

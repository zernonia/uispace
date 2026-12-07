'use client'
// Generated from registry/pro/halftone/halftone.spec.mjs: edit the spec, then run `pnpm generate`.
// Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createHalftone } from '@uiverse/pro/halftone'

export interface HalftoneProps {
  color?: string

  children?: ReactNode
}

export function Halftone(props: HalftoneProps) {
  const [controller] = useState(() => createHalftone({ color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="halftone" ref={root}>
      <canvas data-slot="halftone-canvas" aria-hidden="true"></canvas>
      <div data-slot="halftone-content">{props.children}</div>
    </div>
  )
}

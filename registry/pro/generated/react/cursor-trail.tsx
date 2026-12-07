'use client'
// Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing ribbon of light that follows the pointer and fades behind it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createCursorTrail } from '@uiverse/pro/cursor-trail'

export interface CursorTrailProps {
  color?: string

  children?: ReactNode
}

export function CursorTrail(props: CursorTrailProps) {
  const [controller] = useState(() => createCursorTrail({ color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="cursor-trail" ref={root}>
      <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
      <div data-slot="cursor-trail-content">{props.children}</div>
    </div>
  )
}

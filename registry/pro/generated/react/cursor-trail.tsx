'use client'
// Generated from registry/pro/cursor-trail/cursor-trail.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing ribbon of light that follows the pointer and fades behind it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCursorTrail } from '@uispace/pro/cursor-trail'

export interface CursorTrailProps {
  color?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function CursorTrail(props: CursorTrailProps) {
  const [controller] = useState(() => createCursorTrail({ color: props.color }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'cursor-trail', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="cursor-trail" data-us="" ref={root} className={props.className}>
      <canvas data-slot="cursor-trail-canvas" aria-hidden="true"></canvas>
      <div data-slot="cursor-trail-content">{props.children}</div>
    </div>
  )
}

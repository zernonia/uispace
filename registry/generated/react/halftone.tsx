'use client'
// Generated from registry/halftone/halftone.spec.mjs: edit the spec, then run `pnpm generate`.
// Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createHalftone } from '@uispace/scenes/halftone'

export interface HalftoneProps {
  color?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Halftone(props: HalftoneProps) {
  const [controller] = useState(() => createHalftone({ color: props.color }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'halftone', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="halftone" data-us="" ref={root} className={props.className}>
      <canvas data-slot="halftone-canvas" aria-hidden="true"></canvas>
      <div data-slot="halftone-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/dither-gradient/dither-gradient.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createDitherGradient } from '@uispace/pro/dither-gradient'

export interface DitherGradientProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function DitherGradient(props: DitherGradientProps) {
  const [controller] = useState(() => createDitherGradient({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dither-gradient', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="dither-gradient" data-us="" ref={root} className={props.className}>
      <canvas data-slot="dither-gradient-canvas" aria-hidden="true"></canvas>
      <div data-slot="dither-gradient-content">{props.children}</div>
    </div>
  )
}

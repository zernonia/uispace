'use client'
// Generated from registry/pro/kaleidoscope/kaleidoscope.spec.mjs: edit the spec, then run `pnpm generate`.
// A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createKaleidoscope } from '@uispace/pro/kaleidoscope'

export interface KaleidoscopeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Kaleidoscope(props: KaleidoscopeProps) {
  const [controller] = useState(() => createKaleidoscope({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'kaleidoscope', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="kaleidoscope" data-us="" ref={root} className={props.className}>
      <canvas data-slot="kaleidoscope-canvas" aria-hidden="true"></canvas>
      <div data-slot="kaleidoscope-content">{props.children}</div>
    </div>
  )
}

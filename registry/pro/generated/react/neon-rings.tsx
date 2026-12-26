'use client'
// Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createNeonRings } from '@uispace/pro/neon-rings'

export interface NeonRingsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function NeonRings(props: NeonRingsProps) {
  const [controller] = useState(() => createNeonRings({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'neon-rings', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="neon-rings" data-us="" ref={root} className={props.className}>
      <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-rings-content">{props.children}</div>
    </div>
  )
}

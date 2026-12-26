'use client'
// Generated from registry/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
// Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createNebula } from '@uispace/scenes/nebula'

export interface NebulaProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Nebula(props: NebulaProps) {
  const [controller] = useState(() => createNebula({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'nebula', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="nebula" data-us="" ref={root} className={props.className}>
      <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
      <div data-slot="nebula-content">{props.children}</div>
    </div>
  )
}

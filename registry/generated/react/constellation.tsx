'use client'
// Generated from registry/constellation/constellation.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars drifting in depth, linked by faint lines when close; stars near the pointer light up and a click sends a pulse.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createConstellation } from '@uispace/scenes/constellation'

export interface ConstellationProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Constellation(props: ConstellationProps) {
  const [controller] = useState(() => createConstellation({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'constellation', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="constellation" data-us="" ref={root} className={props.className}>
      <canvas data-slot="constellation-canvas" aria-hidden="true"></canvas>
      <div data-slot="constellation-content">{props.children}</div>
    </div>
  )
}

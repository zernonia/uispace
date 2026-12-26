'use client'
// Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPlasmaBall } from '@uispace/pro/plasma-ball'

export interface PlasmaBallProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function PlasmaBall(props: PlasmaBallProps) {
  const [controller] = useState(() => createPlasmaBall({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'plasma-ball', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="plasma-ball" data-us="" ref={root} className={props.className}>
      <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-ball-content">{props.children}</div>
    </div>
  )
}

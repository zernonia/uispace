'use client'
// Generated from registry/pro/flames/flames.spec.mjs: edit the spec, then run `pnpm generate`.
// A fire licking up from the bottom edge to a white-hot core; it leans toward the pointer, holding stokes it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createFlames } from '@uispace/pro/flames'

export interface FlamesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Flames(props: FlamesProps) {
  const [controller] = useState(() => createFlames({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'flames', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flames" data-us="" ref={root} className={props.className}>
      <canvas data-slot="flames-canvas" aria-hidden="true"></canvas>
      <div data-slot="flames-content">{props.children}</div>
    </div>
  )
}

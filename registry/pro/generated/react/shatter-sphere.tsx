'use client'
// Generated from registry/pro/shatter-sphere/shatter-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted sphere that cracks into turning shards on a click and pulls itself back together; shards lift toward the pointer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createShatterSphere } from '@uispace/pro/shatter-sphere'

export interface ShatterSphereProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ShatterSphere(props: ShatterSphereProps) {
  const [controller] = useState(() => createShatterSphere({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'shatter-sphere', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="shatter-sphere" data-us="" ref={root} className={props.className}>
      <canvas data-slot="shatter-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="shatter-sphere-content">{props.children}</div>
    </div>
  )
}

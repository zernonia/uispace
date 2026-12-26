'use client'
// Generated from registry/pro/keycaps/keycaps.spec.mjs: edit the spec, then run `pnpm generate`.
// A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createKeycaps } from '@uispace/pro/keycaps'

export interface KeycapsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Keycaps(props: KeycapsProps) {
  const [controller] = useState(() => createKeycaps({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'keycaps', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="keycaps" data-us="" ref={root} className={props.className}>
      <canvas data-slot="keycaps-canvas" aria-hidden="true"></canvas>
      <div data-slot="keycaps-content">{props.children}</div>
    </div>
  )
}

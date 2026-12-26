'use client'
// Generated from registry/ripple-rings/ripple-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// A dark pool where every click drops a stone; rings spread, cross and catch the light.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRippleRings } from '@uispace/scenes/ripple-rings'

export interface RippleRingsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function RippleRings(props: RippleRingsProps) {
  const [controller] = useState(() => createRippleRings({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ripple-rings', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ripple-rings" data-us="" ref={root} className={props.className}>
      <canvas data-slot="ripple-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="ripple-rings-content">{props.children}</div>
    </div>
  )
}

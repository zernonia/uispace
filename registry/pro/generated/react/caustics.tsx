'use client'
// Generated from registry/pro/caustics/caustics.spec.mjs: edit the spec, then run `pnpm generate`.
// The shifting web of light on a pool floor; the pointer drags a ripple through the water.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCaustics } from '@uispace/pro/caustics'

export interface CausticsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Caustics(props: CausticsProps) {
  const [controller] = useState(() => createCaustics({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'caustics', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="caustics" data-us="" ref={root} className={props.className}>
      <canvas data-slot="caustics-canvas" aria-hidden="true"></canvas>
      <div data-slot="caustics-content">{props.children}</div>
    </div>
  )
}

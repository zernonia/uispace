'use client'
// Generated from registry/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
// Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createLanterns } from '@uispace/scenes/lanterns'

export interface LanternsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Lanterns(props: LanternsProps) {
  const [controller] = useState(() => createLanterns({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'lanterns', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lanterns" data-us="" ref={root} className={props.className}>
      <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
      <div data-slot="lanterns-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/desk-lamp/desk-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// An articulated desk lamp that turns its head to watch the pointer, casting a warm pool of light on the desk; a click switches it off and on.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createDeskLamp } from '@uispace/pro/desk-lamp'

export interface DeskLampProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function DeskLamp(props: DeskLampProps) {
  const [controller] = useState(() => createDeskLamp({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'desk-lamp', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="desk-lamp" data-us="" ref={root} className={props.className}>
      <canvas data-slot="desk-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="desk-lamp-content">{props.children}</div>
    </div>
  )
}

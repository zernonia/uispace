'use client'
// Generated from registry/pro/lava-lamp/lava-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createLavaLamp } from '@uispace/pro/lava-lamp'

export interface LavaLampProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function LavaLamp(props: LavaLampProps) {
  const [controller] = useState(() => createLavaLamp({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'lava-lamp', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lava-lamp" data-us="" ref={root} className={props.className}>
      <canvas data-slot="lava-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="lava-lamp-content">{props.children}</div>
    </div>
  )
}

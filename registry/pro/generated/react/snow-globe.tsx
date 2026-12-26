'use client'
// Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createSnowGlobe } from '@uispace/pro/snow-globe'

export interface SnowGlobeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SnowGlobe(props: SnowGlobeProps) {
  const [controller] = useState(() => createSnowGlobe({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'snow-globe', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="snow-globe" data-us="" ref={root} className={props.className}>
      <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
      <div data-slot="snow-globe-content">{props.children}</div>
    </div>
  )
}

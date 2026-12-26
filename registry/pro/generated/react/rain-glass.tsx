'use client'
// Generated from registry/pro/rain-glass/rain-glass.spec.mjs: edit the spec, then run `pnpm generate`.
// Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRainGlass } from '@uispace/pro/rain-glass'

export interface RainGlassProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function RainGlass(props: RainGlassProps) {
  const [controller] = useState(() => createRainGlass({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'rain-glass', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="rain-glass" data-us="" ref={root} className={props.className}>
      <canvas data-slot="rain-glass-canvas" aria-hidden="true"></canvas>
      <div data-slot="rain-glass-content">{props.children}</div>
    </div>
  )
}

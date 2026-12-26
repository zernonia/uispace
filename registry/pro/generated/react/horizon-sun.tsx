'use client'
// Generated from registry/pro/horizon-sun/horizon-sun.spec.mjs: edit the spec, then run `pnpm generate`.
// A low sun over still water at dusk, its reflection broken into ripples; the sun follows the pointer along the horizon and flares when held.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createHorizonSun } from '@uispace/pro/horizon-sun'

export interface HorizonSunProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function HorizonSun(props: HorizonSunProps) {
  const [controller] = useState(() => createHorizonSun({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'horizon-sun', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="horizon-sun" data-us="" ref={root} className={props.className}>
      <canvas data-slot="horizon-sun-canvas" aria-hidden="true"></canvas>
      <div data-slot="horizon-sun-content">{props.children}</div>
    </div>
  )
}

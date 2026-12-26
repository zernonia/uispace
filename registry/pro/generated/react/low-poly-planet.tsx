'use client'
// Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createLowPolyPlanet } from '@uispace/pro/low-poly-planet'

export interface LowPolyPlanetProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function LowPolyPlanet(props: LowPolyPlanetProps) {
  const [controller] = useState(() => createLowPolyPlanet({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'low-poly-planet', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="low-poly-planet" data-us="" ref={root} className={props.className}>
      <canvas data-slot="low-poly-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="low-poly-planet-content">{props.children}</div>
    </div>
  )
}

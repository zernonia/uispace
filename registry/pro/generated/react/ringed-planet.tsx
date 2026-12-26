'use client'
// Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRingedPlanet } from '@uispace/pro/ringed-planet'

export interface RingedPlanetProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function RingedPlanet(props: RingedPlanetProps) {
  const [controller] = useState(() => createRingedPlanet({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ringed-planet', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ringed-planet" data-us="" ref={root} className={props.className}>
      <canvas data-slot="ringed-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="ringed-planet-content">{props.children}</div>
    </div>
  )
}

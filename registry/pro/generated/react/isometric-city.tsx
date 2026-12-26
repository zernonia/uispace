'use client'
// Generated from registry/pro/isometric-city/isometric-city.spec.mjs: edit the spec, then run `pnpm generate`.
// A block of towers whose windows light up at dusk, turning slowly; the pointer turns it and a click sends a wave of lights.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createIsometricCity } from '@uispace/pro/isometric-city'

export interface IsometricCityProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function IsometricCity(props: IsometricCityProps) {
  const [controller] = useState(() => createIsometricCity({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'isometric-city', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="isometric-city" data-us="" ref={root} className={props.className}>
      <canvas data-slot="isometric-city-canvas" aria-hidden="true"></canvas>
      <div data-slot="isometric-city-content">{props.children}</div>
    </div>
  )
}

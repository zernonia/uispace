'use client'
// Generated from registry/pro/god-rays/god-rays.spec.mjs: edit the spec, then run `pnpm generate`.
// Shafts of light breaking through a drifting canopy with dust in the beams; the pointer moves the light.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createGodRays } from '@uispace/pro/god-rays'

export interface GodRaysProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function GodRays(props: GodRaysProps) {
  const [controller] = useState(() => createGodRays({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'god-rays', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="god-rays" data-us="" ref={root} className={props.className}>
      <canvas data-slot="god-rays-canvas" aria-hidden="true"></canvas>
      <div data-slot="god-rays-content">{props.children}</div>
    </div>
  )
}

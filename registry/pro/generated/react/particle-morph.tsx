'use client'
// Generated from registry/pro/particle-morph/particle-morph.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createParticleMorph } from '@uispace/pro/particle-morph'

export interface ParticleMorphProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ParticleMorph(props: ParticleMorphProps) {
  const [controller] = useState(() => createParticleMorph({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'particle-morph', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="particle-morph" data-us="" ref={root} className={props.className}>
      <canvas data-slot="particle-morph-canvas" aria-hidden="true"></canvas>
      <div data-slot="particle-morph-content">{props.children}</div>
    </div>
  )
}

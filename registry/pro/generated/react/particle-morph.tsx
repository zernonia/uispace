'use client'
// Generated from registry/pro/particle-morph/particle-morph.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createParticleMorph } from '@uiverse/pro/particle-morph'

export interface ParticleMorphProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function ParticleMorph(props: ParticleMorphProps) {
  const [controller] = useState(() => createParticleMorph({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="particle-morph" ref={root}>
      <canvas data-slot="particle-morph-canvas" aria-hidden="true"></canvas>
      <div data-slot="particle-morph-content">{props.children}</div>
    </div>
  )
}

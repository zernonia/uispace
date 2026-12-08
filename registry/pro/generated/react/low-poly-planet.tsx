'use client'
// Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLowPolyPlanet } from '@uiverse/pro/low-poly-planet'

export interface LowPolyPlanetProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function LowPolyPlanet(props: LowPolyPlanetProps) {
  const [controller] = useState(() => createLowPolyPlanet({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="low-poly-planet" ref={root}>
      <canvas data-slot="low-poly-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="low-poly-planet-content">{props.children}</div>
    </div>
  )
}

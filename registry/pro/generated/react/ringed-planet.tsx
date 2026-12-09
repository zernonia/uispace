'use client'
// Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createRingedPlanet } from '@uiverse/pro/ringed-planet'

export interface RingedPlanetProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function RingedPlanet(props: RingedPlanetProps) {
  const [controller] = useState(() => createRingedPlanet({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ringed-planet" ref={root}>
      <canvas data-slot="ringed-planet-canvas" aria-hidden="true"></canvas>
      <div data-slot="ringed-planet-content">{props.children}</div>
    </div>
  )
}

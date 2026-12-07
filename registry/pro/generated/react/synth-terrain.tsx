'use client'
// Generated from registry/pro/synth-terrain/synth-terrain.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSynthTerrain } from '@uiverse/pro/synth-terrain'

export interface SynthTerrainProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function SynthTerrain(props: SynthTerrainProps) {
  const [controller] = useState(() => createSynthTerrain({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="synth-terrain" ref={root}>
      <canvas data-slot="synth-terrain-canvas" aria-hidden="true"></canvas>
      <div data-slot="synth-terrain-content">{props.children}</div>
    </div>
  )
}

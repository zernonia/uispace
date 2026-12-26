'use client'
// Generated from registry/pro/synth-terrain/synth-terrain.spec.mjs: edit the spec, then run `pnpm generate`.
// An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createSynthTerrain } from '@uispace/pro/synth-terrain'

export interface SynthTerrainProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SynthTerrain(props: SynthTerrainProps) {
  const [controller] = useState(() => createSynthTerrain({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'synth-terrain', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="synth-terrain" data-us="" ref={root} className={props.className}>
      <canvas data-slot="synth-terrain-canvas" aria-hidden="true"></canvas>
      <div data-slot="synth-terrain-content">{props.children}</div>
    </div>
  )
}

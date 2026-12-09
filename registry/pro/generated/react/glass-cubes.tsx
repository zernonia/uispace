'use client'
// Generated from registry/pro/glass-cubes/glass-cubes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rounded glass cubes tumbling in studio light; they drift away from the pointer and scatter on a click.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createGlassCubes } from '@uiverse/pro/glass-cubes'

export interface GlassCubesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function GlassCubes(props: GlassCubesProps) {
  const [controller] = useState(() => createGlassCubes({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="glass-cubes" ref={root}>
      <canvas data-slot="glass-cubes-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-cubes-content">{props.children}</div>
    </div>
  )
}

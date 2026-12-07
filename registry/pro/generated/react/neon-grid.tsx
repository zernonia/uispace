'use client'
// Generated from registry/pro/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createNeonGrid } from '@uiverse/pro/neon-grid'

export interface NeonGridProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function NeonGrid(props: NeonGridProps) {
  const [controller] = useState(() => createNeonGrid({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="neon-grid" ref={root}>
      <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-grid-content">{props.children}</div>
    </div>
  )
}

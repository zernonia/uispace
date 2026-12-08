'use client'
// Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createHexGrid } from '@uiverse/pro/hex-grid'

export interface HexGridProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function HexGrid(props: HexGridProps) {
  const [controller] = useState(() => createHexGrid({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="hex-grid" ref={root}>
      <canvas data-slot="hex-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="hex-grid-content">{props.children}</div>
    </div>
  )
}

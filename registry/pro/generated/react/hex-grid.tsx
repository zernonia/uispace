'use client'
// Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createHexGrid } from '@uispace/pro/hex-grid'

export interface HexGridProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function HexGrid(props: HexGridProps) {
  const [controller] = useState(() => createHexGrid({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hex-grid', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="hex-grid" data-us="" ref={root} className={props.className}>
      <canvas data-slot="hex-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="hex-grid-content">{props.children}</div>
    </div>
  )
}

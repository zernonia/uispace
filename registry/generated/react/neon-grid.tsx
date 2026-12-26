'use client'
// Generated from registry/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createNeonGrid } from '@uispace/scenes/neon-grid'

export interface NeonGridProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function NeonGrid(props: NeonGridProps) {
  const [controller] = useState(() => createNeonGrid({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'neon-grid', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="neon-grid" data-us="" ref={root} className={props.className}>
      <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-grid-content">{props.children}</div>
    </div>
  )
}

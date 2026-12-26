'use client'
// Generated from registry/pro/puzzle-cube/puzzle-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPuzzleCube } from '@uispace/pro/puzzle-cube'

export interface PuzzleCubeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function PuzzleCube(props: PuzzleCubeProps) {
  const [controller] = useState(() => createPuzzleCube({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'puzzle-cube', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="puzzle-cube" data-us="" ref={root} className={props.className}>
      <canvas data-slot="puzzle-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="puzzle-cube-content">{props.children}</div>
    </div>
  )
}

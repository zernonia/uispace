'use client'
// Generated from registry/pro/glass-cubes/glass-cubes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rounded glass cubes tumbling in studio light; they drift away from the pointer and scatter on a click.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createGlassCubes } from '@uispace/pro/glass-cubes'

export interface GlassCubesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function GlassCubes(props: GlassCubesProps) {
  const [controller] = useState(() => createGlassCubes({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'glass-cubes', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="glass-cubes" data-us="" ref={root} className={props.className}>
      <canvas data-slot="glass-cubes-canvas" aria-hidden="true"></canvas>
      <div data-slot="glass-cubes-content">{props.children}</div>
    </div>
  )
}

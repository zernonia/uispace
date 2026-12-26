'use client'
// Generated from registry/pro/voronoi/voronoi.spec.mjs: edit the spec, then run `pnpm generate`.
// Living cells with glowing seams; the cell under the pointer lights up, holding makes them shiver.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createVoronoi } from '@uispace/pro/voronoi'

export interface VoronoiProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Voronoi(props: VoronoiProps) {
  const [controller] = useState(() => createVoronoi({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'voronoi', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="voronoi" data-us="" ref={root} className={props.className}>
      <canvas data-slot="voronoi-canvas" aria-hidden="true"></canvas>
      <div data-slot="voronoi-content">{props.children}</div>
    </div>
  )
}

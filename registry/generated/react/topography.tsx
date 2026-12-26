'use client'
// Generated from registry/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
// An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createTopography } from '@uispace/scenes/topography'

export interface TopographyProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Topography(props: TopographyProps) {
  const [controller] = useState(() => createTopography({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'topography', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="topography" data-us="" ref={root} className={props.className}>
      <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
      <div data-slot="topography-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
// A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createGalaxy } from '@uispace/scenes/galaxy'

export interface GalaxyProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Galaxy(props: GalaxyProps) {
  const [controller] = useState(() => createGalaxy({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'galaxy', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="galaxy" data-us="" ref={root} className={props.className}>
      <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
      <div data-slot="galaxy-content">{props.children}</div>
    </div>
  )
}

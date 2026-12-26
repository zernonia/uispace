'use client'
// Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
// Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createOcean } from '@uispace/pro/ocean'

export interface OceanProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Ocean(props: OceanProps) {
  const [controller] = useState(() => createOcean({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ocean', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ocean" data-us="" ref={root} className={props.className}>
      <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
      <div data-slot="ocean-content">{props.children}</div>
    </div>
  )
}

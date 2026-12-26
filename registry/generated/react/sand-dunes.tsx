'use client'
// Generated from registry/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createSandDunes } from '@uispace/scenes/sand-dunes'

export interface SandDunesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function SandDunes(props: SandDunesProps) {
  const [controller] = useState(() => createSandDunes({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'sand-dunes', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sand-dunes" data-us="" ref={root} className={props.className}>
      <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
      <div data-slot="sand-dunes-content">{props.children}</div>
    </div>
  )
}

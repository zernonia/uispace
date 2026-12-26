'use client'
// Generated from registry/pro/crystal/crystal.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted gem splitting light into the theme colours inside a cage of glowing edges.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCrystal } from '@uispace/pro/crystal'

export interface CrystalProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Crystal(props: CrystalProps) {
  const [controller] = useState(() => createCrystal({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'crystal', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="crystal" data-us="" ref={root} className={props.className}>
      <canvas data-slot="crystal-canvas" aria-hidden="true"></canvas>
      <div data-slot="crystal-content">{props.children}</div>
    </div>
  )
}

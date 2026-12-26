'use client'
// Generated from registry/pro/truchet/truchet.spec.mjs: edit the spec, then run `pnpm generate`.
// A woven maze of arcs whose tiles keep turning to rewire the paths; tiles turn as the pointer passes.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createTruchet } from '@uispace/pro/truchet'

export interface TruchetProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Truchet(props: TruchetProps) {
  const [controller] = useState(() => createTruchet({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'truchet', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="truchet" data-us="" ref={root} className={props.className}>
      <canvas data-slot="truchet-canvas" aria-hidden="true"></canvas>
      <div data-slot="truchet-content">{props.children}</div>
    </div>
  )
}

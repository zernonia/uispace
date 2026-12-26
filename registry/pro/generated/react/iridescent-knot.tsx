'use client'
// Generated from registry/pro/iridescent-knot/iridescent-knot.spec.mjs: edit the spec, then run `pnpm generate`.
// A torus knot in thin-film colours, like oil on chrome; the pointer tilts it and holding winds it up.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createIridescentKnot } from '@uispace/pro/iridescent-knot'

export interface IridescentKnotProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function IridescentKnot(props: IridescentKnotProps) {
  const [controller] = useState(() => createIridescentKnot({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'iridescent-knot', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="iridescent-knot" data-us="" ref={root} className={props.className}>
      <canvas data-slot="iridescent-knot-canvas" aria-hidden="true"></canvas>
      <div data-slot="iridescent-knot-content">{props.children}</div>
    </div>
  )
}

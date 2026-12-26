'use client'
// Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
// Interfering sine fields in the theme colours; the pointer adds its own wave source.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPlasma } from '@uispace/pro/plasma'

export interface PlasmaProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Plasma(props: PlasmaProps) {
  const [controller] = useState(() => createPlasma({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'plasma', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="plasma" data-us="" ref={root} className={props.className}>
      <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-content">{props.children}</div>
    </div>
  )
}

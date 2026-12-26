'use client'
// Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createFerrofluid } from '@uispace/pro/ferrofluid'

export interface FerrofluidProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Ferrofluid(props: FerrofluidProps) {
  const [controller] = useState(() => createFerrofluid({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ferrofluid', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ferrofluid" data-us="" ref={root} className={props.className}>
      <canvas data-slot="ferrofluid-canvas" aria-hidden="true"></canvas>
      <div data-slot="ferrofluid-content">{props.children}</div>
    </div>
  )
}

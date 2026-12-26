'use client'
// Generated from registry/pro/hourglass/hourglass.spec.mjs: edit the spec, then run `pnpm generate`.
// Sand pouring in a thin stream from one bulb to the other as a pile grows below; a click flips the glass with a spin.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createHourglass } from '@uispace/pro/hourglass'

export interface HourglassProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Hourglass(props: HourglassProps) {
  const [controller] = useState(() => createHourglass({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hourglass', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="hourglass" data-us="" ref={root} className={props.className}>
      <canvas data-slot="hourglass-canvas" aria-hidden="true"></canvas>
      <div data-slot="hourglass-content">{props.children}</div>
    </div>
  )
}

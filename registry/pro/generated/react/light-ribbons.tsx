'use client'
// Generated from registry/pro/light-ribbons/light-ribbons.spec.mjs: edit the spec, then run `pnpm generate`.
// Silky ribbons of light weaving and twisting; they bend toward the pointer and dance while held.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createLightRibbons } from '@uispace/pro/light-ribbons'

export interface LightRibbonsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function LightRibbons(props: LightRibbonsProps) {
  const [controller] = useState(() => createLightRibbons({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'light-ribbons', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="light-ribbons" data-us="" ref={root} className={props.className}>
      <canvas data-slot="light-ribbons-canvas" aria-hidden="true"></canvas>
      <div data-slot="light-ribbons-content">{props.children}</div>
    </div>
  )
}

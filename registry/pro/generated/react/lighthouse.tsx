'use client'
// Generated from registry/pro/lighthouse/lighthouse.spec.mjs: edit the spec, then run `pnpm generate`.
// A striped lighthouse on a rock at night, its beam sweeping through sea spray over a rolling sea; the pointer turns the view and a click flashes the lamp.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createLighthouse } from '@uispace/pro/lighthouse'

export interface LighthouseProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Lighthouse(props: LighthouseProps) {
  const [controller] = useState(() => createLighthouse({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'lighthouse', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lighthouse" data-us="" ref={root} className={props.className}>
      <canvas data-slot="lighthouse-canvas" aria-hidden="true"></canvas>
      <div data-slot="lighthouse-content">{props.children}</div>
    </div>
  )
}

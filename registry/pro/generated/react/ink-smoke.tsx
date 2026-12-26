'use client'
// Generated from registry/pro/ink-smoke/ink-smoke.spec.mjs: edit the spec, then run `pnpm generate`.
// Coloured ink curling through water from folded noise; the pointer stirs it, holding pours more.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createInkSmoke } from '@uispace/pro/ink-smoke'

export interface InkSmokeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function InkSmoke(props: InkSmokeProps) {
  const [controller] = useState(() => createInkSmoke({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ink-smoke', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ink-smoke" data-us="" ref={root} className={props.className}>
      <canvas data-slot="ink-smoke-canvas" aria-hidden="true"></canvas>
      <div data-slot="ink-smoke-content">{props.children}</div>
    </div>
  )
}

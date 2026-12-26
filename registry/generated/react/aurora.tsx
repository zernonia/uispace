'use client'
// Generated from registry/aurora/aurora.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createAurora } from '@uispace/scenes/aurora'

export interface AuroraProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Aurora(props: AuroraProps) {
  const [controller] = useState(() => createAurora({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'aurora', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="aurora" data-us="" ref={root} className={props.className}>
      <canvas data-slot="aurora-canvas" aria-hidden="true"></canvas>
      <div data-slot="aurora-content">{props.children}</div>
    </div>
  )
}

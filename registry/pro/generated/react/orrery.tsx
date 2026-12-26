'use client'
// Generated from registry/pro/orrery/orrery.spec.mjs: edit the spec, then run `pnpm generate`.
// A brass clockwork solar system with planets on arms turning around a glowing sun; the pointer tilts it and a click winds it up.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createOrrery } from '@uispace/pro/orrery'

export interface OrreryProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Orrery(props: OrreryProps) {
  const [controller] = useState(() => createOrrery({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'orrery', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="orrery" data-us="" ref={root} className={props.className}>
      <canvas data-slot="orrery-canvas" aria-hidden="true"></canvas>
      <div data-slot="orrery-content">{props.children}</div>
    </div>
  )
}

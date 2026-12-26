'use client'
// Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy, slowly churning sphere that turns to face the pointer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createOrb } from '@uispace/pro/orb'

export interface OrbProps {
  color?: string

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Orb(props: OrbProps) {
  const [controller] = useState(() => createOrb({ color: props.color }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'orb', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="orb" data-us="" ref={root} className={props.className}>
      <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
      <div data-slot="orb-content">{props.children}</div>
    </div>
  )
}

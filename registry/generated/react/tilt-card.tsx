'use client'
// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createTiltCard } from '@uispace/core/tilt-card'

export interface TiltCardProps {
  max?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function TiltCard(props: TiltCardProps) {
  const [controller] = useState(() => createTiltCard({ max: props.max }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'tilt-card', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="tilt-card" data-us="" ref={root} className={props.className}>
      <div data-slot="tilt-card-inner">
        {props.children}
        <span data-slot="tilt-card-glare" aria-hidden="true"></span>
      </div>
    </div>
  )
}

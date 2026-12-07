'use client'
// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createTiltCard } from '@uiverse/core/tilt-card'

export interface TiltCardProps {
  max?: number

  children?: ReactNode
}

export function TiltCard(props: TiltCardProps) {
  const [controller] = useState(() => createTiltCard({ max: props.max }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="tilt-card" ref={root}>
      <div data-slot="tilt-card-inner">
        {props.children}
        <span data-slot="tilt-card-glare" aria-hidden="true"></span>
      </div>
    </div>
  )
}

'use client'
// Generated from registry/pro/orb/orb.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy, slowly churning sphere that turns to face the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createOrb } from '@uiverse/pro/orb'

export interface OrbProps {
  color?: string

  children?: ReactNode
}

export function Orb(props: OrbProps) {
  const [controller] = useState(() => createOrb({ color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="orb" ref={root}>
      <canvas data-slot="orb-canvas" aria-hidden="true"></canvas>
      <div data-slot="orb-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/nebula/nebula.spec.mjs: edit the spec, then run `pnpm generate`.
// Layered clouds of glowing gas over a star field with pointer parallax; holding lights a new star.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createNebula } from '@uiverse/pro/nebula'

export interface NebulaProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Nebula(props: NebulaProps) {
  const [controller] = useState(() => createNebula({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="nebula" ref={root}>
      <canvas data-slot="nebula-canvas" aria-hidden="true"></canvas>
      <div data-slot="nebula-content">{props.children}</div>
    </div>
  )
}

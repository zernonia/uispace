'use client'
// Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createNeonRings } from '@uiverse/pro/neon-rings'

export interface NeonRingsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function NeonRings(props: NeonRingsProps) {
  const [controller] = useState(() => createNeonRings({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="neon-rings" ref={root}>
      <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="neon-rings-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/keycaps/keycaps.spec.mjs: edit the spec, then run `pnpm generate`.
// A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createKeycaps } from '@uiverse/pro/keycaps'

export interface KeycapsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Keycaps(props: KeycapsProps) {
  const [controller] = useState(() => createKeycaps({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="keycaps" ref={root}>
      <canvas data-slot="keycaps-canvas" aria-hidden="true"></canvas>
      <div data-slot="keycaps-content">{props.children}</div>
    </div>
  )
}

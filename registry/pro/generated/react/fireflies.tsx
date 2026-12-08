'use client'
// Generated from registry/pro/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createFireflies } from '@uiverse/pro/fireflies'

export interface FirefliesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Fireflies(props: FirefliesProps) {
  const [controller] = useState(() => createFireflies({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="fireflies" ref={root}>
      <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
      <div data-slot="fireflies-content">{props.children}</div>
    </div>
  )
}

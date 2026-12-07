'use client'
// Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createBreathingSphere } from '@uiverse/pro/breathing-sphere'

export interface BreathingSphereProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function BreathingSphere(props: BreathingSphereProps) {
  const [controller] = useState(() => createBreathingSphere({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="breathing-sphere" ref={root}>
      <canvas data-slot="breathing-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="breathing-sphere-content">{props.children}</div>
    </div>
  )
}

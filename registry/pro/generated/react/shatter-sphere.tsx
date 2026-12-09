'use client'
// Generated from registry/pro/shatter-sphere/shatter-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted sphere that cracks into turning shards on a click and pulls itself back together; shards lift toward the pointer.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createShatterSphere } from '@uiverse/pro/shatter-sphere'

export interface ShatterSphereProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function ShatterSphere(props: ShatterSphereProps) {
  const [controller] = useState(() => createShatterSphere({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="shatter-sphere" ref={root}>
      <canvas data-slot="shatter-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="shatter-sphere-content">{props.children}</div>
    </div>
  )
}

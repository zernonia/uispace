'use client'
// Generated from registry/pro/ripple-rings/ripple-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// A dark pool where every click drops a stone; rings spread, cross and catch the light.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createRippleRings } from '@uiverse/pro/ripple-rings'

export interface RippleRingsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function RippleRings(props: RippleRingsProps) {
  const [controller] = useState(() => createRippleRings({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ripple-rings" ref={root}>
      <canvas data-slot="ripple-rings-canvas" aria-hidden="true"></canvas>
      <div data-slot="ripple-rings-content">{props.children}</div>
    </div>
  )
}

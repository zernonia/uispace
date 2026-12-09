'use client'
// Generated from registry/pro/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
// Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSandDunes } from '@uiverse/pro/sand-dunes'

export interface SandDunesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function SandDunes(props: SandDunesProps) {
  const [controller] = useState(() => createSandDunes({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sand-dunes" ref={root}>
      <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
      <div data-slot="sand-dunes-content">{props.children}</div>
    </div>
  )
}

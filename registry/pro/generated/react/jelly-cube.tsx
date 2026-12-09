'use client'
// Generated from registry/pro/jelly-cube/jelly-cube.spec.mjs: edit the spec, then run `pnpm generate`.
// A translucent gummy cube that dents where pressed and jiggles back into shape when let go.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createJellyCube } from '@uiverse/pro/jelly-cube'

export interface JellyCubeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function JellyCube(props: JellyCubeProps) {
  const [controller] = useState(() => createJellyCube({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="jelly-cube" ref={root}>
      <canvas data-slot="jelly-cube-canvas" aria-hidden="true"></canvas>
      <div data-slot="jelly-cube-content">{props.children}</div>
    </div>
  )
}

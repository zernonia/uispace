'use client'
// Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSnowGlobe } from '@uiverse/pro/snow-globe'

export interface SnowGlobeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function SnowGlobe(props: SnowGlobeProps) {
  const [controller] = useState(() => createSnowGlobe({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="snow-globe" ref={root}>
      <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
      <div data-slot="snow-globe-content">{props.children}</div>
    </div>
  )
}

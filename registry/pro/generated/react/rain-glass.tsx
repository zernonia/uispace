'use client'
// Generated from registry/pro/rain-glass/rain-glass.spec.mjs: edit the spec, then run `pnpm generate`.
// Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createRainGlass } from '@uiverse/pro/rain-glass'

export interface RainGlassProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function RainGlass(props: RainGlassProps) {
  const [controller] = useState(() => createRainGlass({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="rain-glass" ref={root}>
      <canvas data-slot="rain-glass-canvas" aria-hidden="true"></canvas>
      <div data-slot="rain-glass-content">{props.children}</div>
    </div>
  )
}

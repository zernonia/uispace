'use client'
// Generated from registry/pro/lava-lamp/lava-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLavaLamp } from '@uiverse/pro/lava-lamp'

export interface LavaLampProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function LavaLamp(props: LavaLampProps) {
  const [controller] = useState(() => createLavaLamp({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lava-lamp" ref={root}>
      <canvas data-slot="lava-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="lava-lamp-content">{props.children}</div>
    </div>
  )
}

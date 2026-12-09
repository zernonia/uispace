'use client'
// Generated from registry/pro/desk-lamp/desk-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
// An articulated desk lamp that turns its head to watch the pointer, casting a warm pool of light on the desk; a click switches it off and on.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createDeskLamp } from '@uiverse/pro/desk-lamp'

export interface DeskLampProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function DeskLamp(props: DeskLampProps) {
  const [controller] = useState(() => createDeskLamp({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="desk-lamp" ref={root}>
      <canvas data-slot="desk-lamp-canvas" aria-hidden="true"></canvas>
      <div data-slot="desk-lamp-content">{props.children}</div>
    </div>
  )
}

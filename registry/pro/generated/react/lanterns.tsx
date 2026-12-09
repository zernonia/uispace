'use client'
// Generated from registry/pro/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
// Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLanterns } from '@uiverse/pro/lanterns'

export interface LanternsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Lanterns(props: LanternsProps) {
  const [controller] = useState(() => createLanterns({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lanterns" ref={root}>
      <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
      <div data-slot="lanterns-content">{props.children}</div>
    </div>
  )
}

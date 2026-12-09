'use client'
// Generated from registry/pro/tornado/tornado.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of specks spiralling up a twisting funnel whose foot follows the pointer; holding spins it into a storm.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createTornado } from '@uiverse/pro/tornado'

export interface TornadoProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Tornado(props: TornadoProps) {
  const [controller] = useState(() => createTornado({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="tornado" ref={root}>
      <canvas data-slot="tornado-canvas" aria-hidden="true"></canvas>
      <div data-slot="tornado-content">{props.children}</div>
    </div>
  )
}

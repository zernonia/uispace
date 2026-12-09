'use client'
// Generated from registry/pro/constellation/constellation.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars drifting in depth, linked by faint lines when close; stars near the pointer light up and a click sends a pulse.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createConstellation } from '@uiverse/pro/constellation'

export interface ConstellationProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Constellation(props: ConstellationProps) {
  const [controller] = useState(() => createConstellation({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="constellation" ref={root}>
      <canvas data-slot="constellation-canvas" aria-hidden="true"></canvas>
      <div data-slot="constellation-content">{props.children}</div>
    </div>
  )
}

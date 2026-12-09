'use client'
// Generated from registry/pro/arcade-button/arcade-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A big glossy arcade button in a metal bezel that lifts toward the pointer, sinks on a click and sends a ring of light across the floor.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createArcadeButton } from '@uiverse/pro/arcade-button'

export interface ArcadeButtonProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function ArcadeButton(props: ArcadeButtonProps) {
  const [controller] = useState(() => createArcadeButton({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="arcade-button" ref={root}>
      <canvas data-slot="arcade-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="arcade-button-content">{props.children}</div>
    </div>
  )
}

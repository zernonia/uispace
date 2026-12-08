'use client'
// Generated from registry/pro/bubbles/bubbles.spec.mjs: edit the spec, then run `pnpm generate`.
// Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createBubbles } from '@uiverse/pro/bubbles'

export interface BubblesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Bubbles(props: BubblesProps) {
  const [controller] = useState(() => createBubbles({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="bubbles" ref={root}>
      <canvas data-slot="bubbles-canvas" aria-hidden="true"></canvas>
      <div data-slot="bubbles-content">{props.children}</div>
    </div>
  )
}

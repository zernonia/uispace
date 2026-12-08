'use client'
// Generated from registry/pro/flames/flames.spec.mjs: edit the spec, then run `pnpm generate`.
// A fire licking up from the bottom edge to a white-hot core; it leans toward the pointer, holding stokes it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createFlames } from '@uiverse/pro/flames'

export interface FlamesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Flames(props: FlamesProps) {
  const [controller] = useState(() => createFlames({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="flames" ref={root}>
      <canvas data-slot="flames-canvas" aria-hidden="true"></canvas>
      <div data-slot="flames-content">{props.children}</div>
    </div>
  )
}

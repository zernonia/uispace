'use client'
// Generated from registry/pro/kaleidoscope/kaleidoscope.spec.mjs: edit the spec, then run `pnpm generate`.
// A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createKaleidoscope } from '@uiverse/pro/kaleidoscope'

export interface KaleidoscopeProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Kaleidoscope(props: KaleidoscopeProps) {
  const [controller] = useState(() => createKaleidoscope({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="kaleidoscope" ref={root}>
      <canvas data-slot="kaleidoscope-canvas" aria-hidden="true"></canvas>
      <div data-slot="kaleidoscope-content">{props.children}</div>
    </div>
  )
}

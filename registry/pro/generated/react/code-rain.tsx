'use client'
// Generated from registry/pro/code-rain/code-rain.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createCodeRain } from '@uiverse/pro/code-rain'

export interface CodeRainProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function CodeRain(props: CodeRainProps) {
  const [controller] = useState(() => createCodeRain({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="code-rain" ref={root}>
      <canvas data-slot="code-rain-canvas" aria-hidden="true"></canvas>
      <div data-slot="code-rain-content">{props.children}</div>
    </div>
  )
}

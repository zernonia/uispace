'use client'
// Generated from registry/pro/lighthouse/lighthouse.spec.mjs: edit the spec, then run `pnpm generate`.
// A striped lighthouse on a rock at night, its beam sweeping through sea spray over a rolling sea; the pointer turns the view and a click flashes the lamp.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createLighthouse } from '@uiverse/pro/lighthouse'

export interface LighthouseProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Lighthouse(props: LighthouseProps) {
  const [controller] = useState(() => createLighthouse({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="lighthouse" ref={root}>
      <canvas data-slot="lighthouse-canvas" aria-hidden="true"></canvas>
      <div data-slot="lighthouse-content">{props.children}</div>
    </div>
  )
}

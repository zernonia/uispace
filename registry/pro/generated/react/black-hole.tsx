'use client'
// Generated from registry/pro/black-hole/black-hole.spec.mjs: edit the spec, then run `pnpm generate`.
// A black hole whose accretion disk bends over and under its shadow; the pointer tilts the view, holding feeds it.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createBlackHole } from '@uiverse/pro/black-hole'

export interface BlackHoleProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function BlackHole(props: BlackHoleProps) {
  const [controller] = useState(() => createBlackHole({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="black-hole" ref={root}>
      <canvas data-slot="black-hole-canvas" aria-hidden="true"></canvas>
      <div data-slot="black-hole-content">{props.children}</div>
    </div>
  )
}

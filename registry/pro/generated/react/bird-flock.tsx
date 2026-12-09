'use client'
// Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
// A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createBirdFlock } from '@uiverse/pro/bird-flock'

export interface BirdFlockProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function BirdFlock(props: BirdFlockProps) {
  const [controller] = useState(() => createBirdFlock({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="bird-flock" ref={root}>
      <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
      <div data-slot="bird-flock-content">{props.children}</div>
    </div>
  )
}

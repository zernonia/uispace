'use client'
// Generated from registry/pro/retro-tv/retro-tv.spec.mjs: edit the spec, then run `pnpm generate`.
// A chunky old television on a side table, its curved screen flickering with colour bars and scanlines; a click changes the channel through static.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createRetroTv } from '@uiverse/pro/retro-tv'

export interface RetroTvProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function RetroTv(props: RetroTvProps) {
  const [controller] = useState(() => createRetroTv({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="retro-tv" ref={root}>
      <canvas data-slot="retro-tv-canvas" aria-hidden="true"></canvas>
      <div data-slot="retro-tv-content">{props.children}</div>
    </div>
  )
}

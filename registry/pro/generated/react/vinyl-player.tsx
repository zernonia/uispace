'use client'
// Generated from registry/pro/vinyl-player/vinyl-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createVinylPlayer } from '@uiverse/pro/vinyl-player'

export interface VinylPlayerProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function VinylPlayer(props: VinylPlayerProps) {
  const [controller] = useState(() => createVinylPlayer({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="vinyl-player" ref={root}>
      <canvas data-slot="vinyl-player-canvas" aria-hidden="true"></canvas>
      <div data-slot="vinyl-player-content">{props.children}</div>
    </div>
  )
}

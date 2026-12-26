'use client'
// Generated from registry/pro/vinyl-player/vinyl-player.spec.mjs: edit the spec, then run `pnpm generate`.
// A turntable with grooves catching a moving sheen as the record spins; a click lifts or drops the tonearm and the platter spins up or winds down.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createVinylPlayer } from '@uispace/pro/vinyl-player'

export interface VinylPlayerProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function VinylPlayer(props: VinylPlayerProps) {
  const [controller] = useState(() => createVinylPlayer({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'vinyl-player', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="vinyl-player" data-us="" ref={root} className={props.className}>
      <canvas data-slot="vinyl-player-canvas" aria-hidden="true"></canvas>
      <div data-slot="vinyl-player-content">{props.children}</div>
    </div>
  )
}

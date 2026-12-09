'use client'
// Generated from registry/pro/sound-sphere/sound-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createSoundSphere } from '@uiverse/pro/sound-sphere'

export interface SoundSphereProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function SoundSphere(props: SoundSphereProps) {
  const [controller] = useState(() => createSoundSphere({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="sound-sphere" ref={root}>
      <canvas data-slot="sound-sphere-canvas" aria-hidden="true"></canvas>
      <div data-slot="sound-sphere-content">{props.children}</div>
    </div>
  )
}

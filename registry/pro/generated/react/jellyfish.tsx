'use client'
// Generated from registry/pro/jellyfish/jellyfish.spec.mjs: edit the spec, then run `pnpm generate`.
// Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createJellyfish } from '@uiverse/pro/jellyfish'

export interface JellyfishProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Jellyfish(props: JellyfishProps) {
  const [controller] = useState(() => createJellyfish({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="jellyfish" ref={root}>
      <canvas data-slot="jellyfish-canvas" aria-hidden="true"></canvas>
      <div data-slot="jellyfish-content">{props.children}</div>
    </div>
  )
}

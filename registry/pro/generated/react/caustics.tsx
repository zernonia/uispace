'use client'
// Generated from registry/pro/caustics/caustics.spec.mjs: edit the spec, then run `pnpm generate`.
// The shifting web of light on a pool floor; the pointer drags a ripple through the water.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createCaustics } from '@uiverse/pro/caustics'

export interface CausticsProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Caustics(props: CausticsProps) {
  const [controller] = useState(() => createCaustics({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="caustics" ref={root}>
      <canvas data-slot="caustics-canvas" aria-hidden="true"></canvas>
      <div data-slot="caustics-content">{props.children}</div>
    </div>
  )
}

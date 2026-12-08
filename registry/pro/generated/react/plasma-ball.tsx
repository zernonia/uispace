'use client'
// Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
// A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createPlasmaBall } from '@uiverse/pro/plasma-ball'

export interface PlasmaBallProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function PlasmaBall(props: PlasmaBallProps) {
  const [controller] = useState(() => createPlasmaBall({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="plasma-ball" ref={root}>
      <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-ball-content">{props.children}</div>
    </div>
  )
}

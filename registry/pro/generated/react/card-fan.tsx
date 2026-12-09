'use client'
// Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
// A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createCardFan } from '@uiverse/pro/card-fan'

export interface CardFanProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function CardFan(props: CardFanProps) {
  const [controller] = useState(() => createCardFan({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="card-fan" ref={root}>
      <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
      <div data-slot="card-fan-content">{props.children}</div>
    </div>
  )
}

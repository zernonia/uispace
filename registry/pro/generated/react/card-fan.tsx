'use client'
// Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
// A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createCardFan } from '@uispace/pro/card-fan'

export interface CardFanProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function CardFan(props: CardFanProps) {
  const [controller] = useState(() => createCardFan({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'card-fan', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="card-fan" data-us="" ref={root} className={props.className}>
      <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
      <div data-slot="card-fan-content">{props.children}</div>
    </div>
  )
}

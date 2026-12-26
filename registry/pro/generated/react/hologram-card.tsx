'use client'
// Generated from registry/pro/hologram-card/hologram-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A floating holographic card with foil, scanlines and glitches; it tilts toward the pointer.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createHologramCard } from '@uispace/pro/hologram-card'

export interface HologramCardProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function HologramCard(props: HologramCardProps) {
  const [controller] = useState(() => createHologramCard({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hologram-card', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="hologram-card" data-us="" ref={root} className={props.className}>
      <canvas data-slot="hologram-card-canvas" aria-hidden="true"></canvas>
      <div data-slot="hologram-card-content">{props.children}</div>
    </div>
  )
}

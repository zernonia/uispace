'use client'
// Generated from registry/pro/arcade-button/arcade-button.spec.mjs: edit the spec, then run `pnpm generate`.
// A big glossy arcade button in a metal bezel that lifts toward the pointer, sinks on a click and sends a ring of light across the floor.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createArcadeButton } from '@uispace/pro/arcade-button'

export interface ArcadeButtonProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ArcadeButton(props: ArcadeButtonProps) {
  const [controller] = useState(() => createArcadeButton({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'arcade-button', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="arcade-button" data-us="" ref={root} className={props.className}>
      <canvas data-slot="arcade-button-canvas" aria-hidden="true"></canvas>
      <div data-slot="arcade-button-content">{props.children}</div>
    </div>
  )
}

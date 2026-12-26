'use client'
// Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
// A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createBirdFlock } from '@uispace/pro/bird-flock'

export interface BirdFlockProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function BirdFlock(props: BirdFlockProps) {
  const [controller] = useState(() => createBirdFlock({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'bird-flock', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="bird-flock" data-us="" ref={root} className={props.className}>
      <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
      <div data-slot="bird-flock-content">{props.children}</div>
    </div>
  )
}

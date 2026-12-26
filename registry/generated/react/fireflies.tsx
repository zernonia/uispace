'use client'
// Generated from registry/fireflies/fireflies.spec.mjs: edit the spec, then run `pnpm generate`.
// Soft lights drifting and blinking in the dark; they swarm around the pointer and flare while held.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createFireflies } from '@uispace/scenes/fireflies'

export interface FirefliesProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Fireflies(props: FirefliesProps) {
  const [controller] = useState(() => createFireflies({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'fireflies', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="fireflies" data-us="" ref={root} className={props.className}>
      <canvas data-slot="fireflies-canvas" aria-hidden="true"></canvas>
      <div data-slot="fireflies-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/jellyfish/jellyfish.spec.mjs: edit the spec, then run `pnpm generate`.
// Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createJellyfish } from '@uispace/pro/jellyfish'

export interface JellyfishProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function Jellyfish(props: JellyfishProps) {
  const [controller] = useState(() => createJellyfish({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'jellyfish', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="jellyfish" data-us="" ref={root} className={props.className}>
      <canvas data-slot="jellyfish-canvas" aria-hidden="true"></canvas>
      <div data-slot="jellyfish-content">{props.children}</div>
    </div>
  )
}

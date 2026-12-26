'use client'
// Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
import { useEffect, useRef, useState } from 'react'
import { createGlobe } from '@uispace/pro/globe'

export interface GlobeProps {
  color?: string
  speed?: number

  /** Added to the root element's classes. */
  className?: string
}

export function Globe(props: GlobeProps) {
  const [controller] = useState(() => createGlobe({ color: props.color, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'globe', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="globe" role="img" aria-label="A spinning globe" data-us="" ref={root} className={props.className}>
      <canvas data-slot="globe-canvas" aria-hidden="true"></canvas>
    </div>
  )
}

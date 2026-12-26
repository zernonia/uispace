'use client'
// Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPendulumWave } from '@uispace/pro/pendulum-wave'

export interface PendulumWaveProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function PendulumWave(props: PendulumWaveProps) {
  const [controller] = useState(() => createPendulumWave({ colors: props.colors, speed: props.speed }))
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'pendulum-wave', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="pendulum-wave" data-us="" ref={root} className={props.className}>
      <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="pendulum-wave-content">{props.children}</div>
    </div>
  )
}

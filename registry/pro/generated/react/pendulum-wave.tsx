'use client'
// Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createPendulumWave } from '@uiverse/pro/pendulum-wave'

export interface PendulumWaveProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function PendulumWave(props: PendulumWaveProps) {
  const [controller] = useState(() => createPendulumWave({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="pendulum-wave" ref={root}>
      <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="pendulum-wave-content">{props.children}</div>
    </div>
  )
}

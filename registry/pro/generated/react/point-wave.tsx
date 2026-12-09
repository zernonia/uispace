'use client'
// Generated from registry/pro/point-wave/point-wave.spec.mjs: edit the spec, then run `pnpm generate`.
// A sea of glowing points rolling in waves; a swell rises under the pointer and each click drops a spreading ring.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createPointWave } from '@uiverse/pro/point-wave'

export interface PointWaveProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function PointWave(props: PointWaveProps) {
  const [controller] = useState(() => createPointWave({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="point-wave" ref={root}>
      <canvas data-slot="point-wave-canvas" aria-hidden="true"></canvas>
      <div data-slot="point-wave-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
// A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createFerrofluid } from '@uiverse/pro/ferrofluid'

export interface FerrofluidProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Ferrofluid(props: FerrofluidProps) {
  const [controller] = useState(() => createFerrofluid({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ferrofluid" ref={root}>
      <canvas data-slot="ferrofluid-canvas" aria-hidden="true"></canvas>
      <div data-slot="ferrofluid-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
// Interfering sine fields in the theme colours; the pointer adds its own wave source.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createPlasma } from '@uiverse/pro/plasma'

export interface PlasmaProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Plasma(props: PlasmaProps) {
  const [controller] = useState(() => createPlasma({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="plasma" ref={root}>
      <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
      <div data-slot="plasma-content">{props.children}</div>
    </div>
  )
}

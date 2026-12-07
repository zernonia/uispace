'use client'
// Generated from registry/pro/crystal/crystal.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted gem splitting light into the theme colours inside a cage of glowing edges.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createCrystal } from '@uiverse/pro/crystal'

export interface CrystalProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Crystal(props: CrystalProps) {
  const [controller] = useState(() => createCrystal({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="crystal" ref={root}>
      <canvas data-slot="crystal-canvas" aria-hidden="true"></canvas>
      <div data-slot="crystal-content">{props.children}</div>
    </div>
  )
}

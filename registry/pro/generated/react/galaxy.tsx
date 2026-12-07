'use client'
// Generated from registry/pro/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
// A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createGalaxy } from '@uiverse/pro/galaxy'

export interface GalaxyProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Galaxy(props: GalaxyProps) {
  const [controller] = useState(() => createGalaxy({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="galaxy" ref={root}>
      <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
      <div data-slot="galaxy-content">{props.children}</div>
    </div>
  )
}

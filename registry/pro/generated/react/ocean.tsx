'use client'
// Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
// Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createOcean } from '@uiverse/pro/ocean'

export interface OceanProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function Ocean(props: OceanProps) {
  const [controller] = useState(() => createOcean({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ocean" ref={root}>
      <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
      <div data-slot="ocean-content">{props.children}</div>
    </div>
  )
}

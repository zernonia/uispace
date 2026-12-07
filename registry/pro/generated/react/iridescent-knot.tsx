'use client'
// Generated from registry/pro/iridescent-knot/iridescent-knot.spec.mjs: edit the spec, then run `pnpm generate`.
// A torus knot in thin-film colours, like oil on chrome; the pointer tilts it and holding winds it up.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createIridescentKnot } from '@uiverse/pro/iridescent-knot'

export interface IridescentKnotProps {
  colors?: string[]
  speed?: number

  children?: ReactNode
}

export function IridescentKnot(props: IridescentKnotProps) {
  const [controller] = useState(() => createIridescentKnot({ colors: props.colors, speed: props.speed }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColors(props.colors), [controller, props.colors])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="iridescent-knot" ref={root}>
      <canvas data-slot="iridescent-knot-canvas" aria-hidden="true"></canvas>
      <div data-slot="iridescent-knot-content">{props.children}</div>
    </div>
  )
}

'use client'
// Generated from registry/pro/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
// Stars rushing past; the pointer steers, and holding it down engages warp.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createStarfield } from '@uiverse/pro/starfield'

export interface StarfieldProps {
  color?: string

  children?: ReactNode
}

export function Starfield(props: StarfieldProps) {
  const [controller] = useState(() => createStarfield({ color: props.color }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setColor(props.color), [controller, props.color])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="starfield" ref={root}>
      <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
      <div data-slot="starfield-content">{props.children}</div>
    </div>
  )
}
